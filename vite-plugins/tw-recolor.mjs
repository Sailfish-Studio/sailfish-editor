import fs from 'node:fs';
import path from 'node:path';

// 主题图标换色：把 SVG 里的旧紫色替换成运行时主题色。
// @why 这是业务功能而非构建兼容层，故用 Vite 原生 load 钩子实现，
// 源码以 './icon.svg?recolor' 表达意图，不依赖任何 webpack loader 语法。
// @constraint id 必须以 .js 结尾且 query 里不出现 .svg 后缀：
// Rolldown 依赖扫描器按后缀判定模块类型，裸 query 会被误判为资源模块。
const OLD_PRIMARY_COLOR = '#855cd6';
const MARK = '?recolor';
const VIRTUAL = 'tw-recolor:';

const resolveSvg = (importer, spec) => {
    const base = importer.startsWith('/@fs/') ? importer.slice('/@fs'.length) : importer;
    return path.resolve(path.dirname(base), spec);
};

export const twRecolor = () => ({
    name: 'sailfish:tw-recolor',
    enforce: 'pre',

    resolveId (source, importer) {
        if (!source.endsWith(MARK) || !importer) {
            return null;
        }
        const spec = source.slice(0, -MARK.length);
        const svg = resolveSvg(importer, spec);
        const key = Buffer.from(svg).toString('base64url');
        return `${VIRTUAL}${key}.js?recolor=1`;
    },

    load (id) {
        if (!id.startsWith(VIRTUAL)) {
            return null;
        }
        const q = id.indexOf('?');
        const key = id.slice(VIRTUAL.length, q).replace(/\.js$/, '');
        const svg = Buffer.from(key, 'base64url').toString();
        let source;
        try {
            source = fs.readFileSync(svg, 'utf8');
        } catch {
            return null;
        }
        // 与上游 tw-recolor/build.js 产物一致：默认导出 getSRC() 函数。
        const original = JSON.stringify(source);
        const code = `const original = ${original};\n` +
            `export default function getSRC () {\n` +
            `  const recolored = typeof Recolor === 'object' ? ` +
            `original.replace(/${OLD_PRIMARY_COLOR}/gi, Recolor.primary) : original;\n` +
            `  return 'data:image/svg+xml;,' + encodeURIComponent(recolored);\n` +
            `}\n`;
        return {code, map: null};
    }
});
