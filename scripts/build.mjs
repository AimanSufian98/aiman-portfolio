import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const assetsDir = path.join(distDir, "assets");

const babelDir =
  "/opt/nvm/versions/node/v22.23.5/lib/node_modules/jest/node_modules/@babel";
const babel = require(path.join(babelDir, "core"));
const syntaxJsx = require(path.join(babelDir, "plugin-syntax-jsx"));

/**
 * Minimal, standards-compliant JSX -> React.createElement transform plugin
 * built directly on @babel/core + @babel/plugin-syntax-jsx.
 */
function jsxToCreateElementPlugin({ types: t }) {
  function convertTagName(nameNode) {
    if (t.isJSXIdentifier(nameNode)) {
      const name = nameNode.name;
      if (/^[a-z]/.test(name) || name.includes("-")) {
        return t.stringLiteral(name);
      }
      return t.identifier(name);
    }
    if (t.isJSXMemberExpression(nameNode)) {
      return t.memberExpression(
        convertTagName(nameNode.object),
        t.identifier(nameNode.property.name)
      );
    }
    throw new Error(`Unsupported JSX tag node: ${nameNode.type}`);
  }

  function convertAttributeValue(val) {
    if (!val) return t.booleanLiteral(true);
    if (t.isStringLiteral(val)) return val;
    if (t.isJSXExpressionContainer(val)) return val.expression;
    return val;
  }

  function convertAttributes(attrs) {
    if (!attrs.length) return t.nullLiteral();
    const props = [];
    for (const attr of attrs) {
      if (t.isJSXAttribute(attr)) {
        const keyName = attr.name.name;
        const key = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(keyName)
          ? t.identifier(keyName)
          : t.stringLiteral(keyName);
        props.push(t.objectProperty(key, convertAttributeValue(attr.value)));
      } else if (t.isJSXSpreadAttribute(attr)) {
        props.push(t.spreadElement(attr.argument));
      }
    }
    return t.objectExpression(props);
  }

  function cleanJsxText(raw) {
    const lines = raw.split(/\r\n|\n|\r/);
    let lastNonEmpty = 0;
    for (let i = 0; i < lines.length; i++) {
      if (/[^ \t]/.test(lines[i])) lastNonEmpty = i;
    }
    let out = "";
    for (let i = 0; i < lines.length; i++) {
      const isFirst = i === 0;
      const isLast = i === lines.length - 1;
      const isLastNonEmpty = i === lastNonEmpty;
      let line = lines[i].replace(/\t/g, " ");
      if (!isFirst) line = line.replace(/^[ ]+/, "");
      if (!isLast) line = line.replace(/[ ]+$/, "");
      if (line) {
        if (!isLastNonEmpty) line += " ";
        out += line;
      }
    }
    return out;
  }

  function convertChildren(children) {
    const out = [];
    for (const child of children) {
      if (t.isJSXText(child)) {
        const cleaned = cleanJsxText(child.value);
        if (cleaned) out.push(t.stringLiteral(cleaned));
      } else if (t.isJSXExpressionContainer(child)) {
        if (!t.isJSXEmptyExpression(child.expression)) {
          out.push(child.expression);
        }
      } else if (t.isExpression(child)) {
        out.push(child);
      }
    }
    return out;
  }

  return {
    inherits: syntaxJsx.default || syntaxJsx,
    visitor: {
      JSXElement: {
        exit(nodePath) {
          const { openingElement, children } = nodePath.node;
          const tag = convertTagName(openingElement.name);
          const props = convertAttributes(openingElement.attributes);
          const kids = convertChildren(children);
          nodePath.replaceWith(
            t.callExpression(
              t.memberExpression(
                t.identifier("React"),
                t.identifier("createElement")
              ),
              [tag, props, ...kids]
            )
          );
        },
      },
      JSXFragment: {
        exit(nodePath) {
          const kids = convertChildren(nodePath.node.children);
          nodePath.replaceWith(
            t.callExpression(
              t.memberExpression(
                t.identifier("React"),
                t.identifier("createElement")
              ),
              [
                t.memberExpression(
                  t.identifier("React"),
                  t.identifier("Fragment")
                ),
                t.nullLiteral(),
                ...kids,
              ]
            )
          );
        },
      },
    },
  };
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function compileBundle(contentSrc, mainSrc) {
  const cleanContent = contentSrc.replace(/^export\s+/gm, "");
  const cleanMain = mainSrc.replace(
    /^import\s+[\s\S]*?from\s+["']\.\/content\.js["'];?\s*/m,
    ""
  );
  const combined = `(() => {\n${cleanContent}\n${cleanMain}\n})();\n`;
  const result = babel.transformSync(combined, {
    filename: "main.jsx",
    plugins: [jsxToCreateElementPlugin],
    compact: true,
    comments: false,
  });
  return result.code;
}

// 1. Reset dist/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(assetsDir, { recursive: true });

// 2. Copy static public assets (portrait, avatar, both original CV PDFs)
copyDir(path.join(rootDir, "public"), distDir);

// 3. Copy CSS and React production bundles
const cssRaw = fs.readFileSync(path.join(rootDir, "src/style.css"), "utf8");
const reactJs = fs.readFileSync(
  path.join(rootDir, "vendor/react.production.min.js"),
  "utf8"
);
const reactDomJs = fs.readFileSync(
  path.join(rootDir, "vendor/react-dom.production.min.js"),
  "utf8"
);

fs.writeFileSync(path.join(assetsDir, "style.css"), cssRaw);
fs.writeFileSync(path.join(assetsDir, "react.production.min.js"), reactJs);
fs.writeFileSync(
  path.join(assetsDir, "react-dom.production.min.js"),
  reactDomJs
);

// 4. Compile React JSX app bundle for standard dist/
const contentSrc = fs.readFileSync(
  path.join(rootDir, "src/content.js"),
  "utf8"
);
const mainSrc = fs.readFileSync(path.join(rootDir, "src/main.jsx"), "utf8");
const appJs = compileBundle(contentSrc, mainSrc);
fs.writeFileSync(path.join(assetsDir, "app.js"), appJs);

// 5. Write root index.html (Brand 3D default), .nojekyll, plus dedicated /brand/ and /digital/ entry routes
const indexHtml = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
fs.writeFileSync(path.join(distDir, "index.html"), indexHtml);
fs.writeFileSync(path.join(distDir, ".nojekyll"), "");

for (const ed of ["brand", "digital"]) {
  const edDir = path.join(distDir, ed);
  fs.mkdirSync(edDir, { recursive: true });
  const edHtml = indexHtml.replace(
    "<head>",
    `<head>\n    <base href="../" />\n    <script>window.__INITIAL_EDITION__="${ed}";</script>`
  );
  fs.writeFileSync(path.join(edDir, "index.html"), edHtml);
}

// 6. Build self-contained standalone HTML files for BOTH editions
const toDataUri = (filePath, mime) => {
  const b64 = fs.readFileSync(filePath).toString("base64");
  return `data:${mime};base64,${b64}`;
};

const portraitUri = toDataUri(
  path.join(rootDir, "public/portrait.jpg"),
  "image/jpeg"
);
const avatarUri = toDataUri(
  path.join(rootDir, "public/portrait-avatar.jpg"),
  "image/jpeg"
);
const cvDigitalUri = toDataUri(
  path.join(rootDir, "public/cv/Aiman_Bin_Sufian_CV_Digital_AI.pdf"),
  "application/pdf"
);
const cvBrandUri = toDataUri(
  path.join(rootDir, "public/cv/Aiman_Bin_Sufian_CV_Brand_Marketing.pdf"),
  "application/pdf"
);

let standaloneContent = contentSrc
  .replace("./portrait.jpg", portraitUri)
  .replace("./portrait-avatar.jpg", avatarUri)
  .replace("./cv/Aiman_Bin_Sufian_CV_Digital_AI.pdf", cvDigitalUri)
  .replace("./cv/Aiman_Bin_Sufian_CV_Brand_Marketing.pdf", cvBrandUri);

const workDir = path.join(rootDir, "public/work");
if (fs.existsSync(workDir)) {
  for (const file of fs.readdirSync(workDir)) {
    const ext = path.extname(file).toLowerCase();
    const mime = ext === ".png" ? "image/png" : "image/jpeg";
    const uri = toDataUri(path.join(workDir, file), mime);
    standaloneContent = standaloneContent.replaceAll(`./work/${file}`, uri);
  }
}

const standaloneAppJs = compileBundle(standaloneContent, mainSrc);
function makeStandaloneHtml(edition, title) {
  return `<!doctype html>
<html lang="en" id="top">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="Commercially experienced brand marketer driving growth across Power Root, Nestlé and Samsung—leveraging AI to maximise efficiency and commercial impact." />
    <link rel="icon" href="data:," />
    <script>window.__INITIAL_EDITION__="${edition}";</script>
    <style>${cssRaw}</style>
  </head>
  <body>
    <div id="root"></div>
    <script>${reactJs}</script>
    <script>${reactDomJs}</script>
    <script>${standaloneAppJs}</script>
  </body>
</html>
`;
}

const brandStandalone = makeStandaloneHtml(
  "brand",
  "Aiman Bin Sufian — Brand Marketing Portfolio (3D Edition)"
);
const digitalStandalone = makeStandaloneHtml(
  "digital",
  "Aiman Bin Sufian — Commercial & AI Efficiency Portfolio (Motion Edition)"
);

fs.writeFileSync(
  path.join(distDir, "Aiman_Portfolio_Standalone.html"),
  brandStandalone
);
fs.writeFileSync(
  path.join(distDir, "Aiman_Portfolio_Brand_3D.html"),
  brandStandalone
);
fs.writeFileSync(
  path.join(distDir, "Aiman_Portfolio_Digital_Motion.html"),
  digitalStandalone
);

console.log("Production build complete:");
console.log("  dist/index.html + /brand/ + /digital/ ready");
console.log("  dist/assets/app.js:", Buffer.byteLength(appJs), "bytes");
console.log("  dist/assets/style.css:", Buffer.byteLength(cssRaw), "bytes");
console.log(
  "  dist/Aiman_Portfolio_Brand_3D.html:",
  Buffer.byteLength(brandStandalone),
  "bytes"
);
console.log(
  "  dist/Aiman_Portfolio_Digital_Motion.html:",
  Buffer.byteLength(digitalStandalone),
  "bytes"
);
