import fs from 'node:fs';
import path from 'node:path';

// linebreak / grapheme-breaker 用 brfs 的写法在构建期把数据文件内联进来：
//   fs.readFileSync(__dirname + '/classes.trie', 'base64')
// webpack 时代靠 ify-loader 做这件事；Vite 没有 brfs，浏览器里既没有 __dirname
// 也没有 fs，运行到模块初始化就抛 "__dirname is not defined"。
// 这里在解析层把「读本地数据文件」换成内联字节，等价于 brfs 的行为，不改依赖源码。
// @constraint 必须同时挂在 Vite plugins 与 optimizeDeps.rolldownOptions.plugins：
// 这两个包都是 CJS 依赖，dev 下走预打包，只会经过后者。
const SUPPORTED = /(linebreak|grapheme-breaker)/;
const READ = /fs\.readFileSync\(\s*__dirname\s*\+\s*(['"])\/([^'"]+)\1\s*(?:,\s*(['"])(\w+)\3\s*)?\)/g;

export const inlineNodeReads = () => ({
    name: 'sailfish-inline-node-reads',
    enforce: 'pre',

    transform (code, id) {
        if (!SUPPORTED.test(id) || !code.includes('readFileSync')) {
            return null;
        }
        let changed = false;
        const out = code.replace(READ, (match, _q, file, _q2, encoding) => {
            const target = path.join(path.dirname(id.split('?')[0]), file);
            if (!fs.existsSync(target)) {
                return match;
            }
            changed = true;
            const raw = fs.readFileSync(target);
            const b64 = raw.toString('base64');
            // @why 保持返回类型与调用方一致：base64 参数要字符串，
            // 不传编码的 unicode-trie 要 Uint8Array。
            return encoding === 'base64'
                ? JSON.stringify(b64)
                : `Uint8Array.from(atob(${JSON.stringify(b64)}), c => c.charCodeAt(0))`;
        });
        return changed ? out : null;
    }
});
