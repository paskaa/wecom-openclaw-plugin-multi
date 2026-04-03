'use strict';

var node_fs = require('node:fs');
var path = require('node:path');
var node_url = require('node:url');

var _documentCurrentScript = typeof document !== 'undefined' ? document.currentScript : null;
/** 从 package.json 中读取版本号，兼容打包产物和直接运行 .ts 两种场景 */
const getVersion = () => {
    try {
        // ESM 环境使用 import.meta.url，CJS 环境使用全局 __dirname
        const currentDir = path.dirname(node_url.fileURLToPath((typeof document === 'undefined' ? require('u' + 'rl').pathToFileURL(__filename).href : (_documentCurrentScript && _documentCurrentScript.tagName.toUpperCase() === 'SCRIPT' && _documentCurrentScript.src || new URL('src/version.js', document.baseURI).href))));
        // 直接运行 .ts 时在 src/ 下，打包后在 dist/ 下，都向上一级找 package.json
        const pkgPath = path.resolve(currentDir, "..", "package.json");
        const pkg = JSON.parse(node_fs.readFileSync(pkgPath, "utf-8"));
        return pkg.version ?? "";
    }
    catch {
        return "";
    }
};
/** 插件版本号，来源于 package.json */
const PLUGIN_VERSION = getVersion();

exports.PLUGIN_VERSION = PLUGIN_VERSION;
//# sourceMappingURL=version.js.map
