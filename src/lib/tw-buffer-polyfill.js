import * as bufferModule from 'buffer';

// webpack 通过 ProvidePlugin 全局注入 Buffer；Vite 的 define 只把标识符换成
// globalThis.Buffer，不负责给它赋值。@sailfish/storage 等包在模块顶层就调用
// Buffer.from(...)，所以必须在它们被求值之前把 Buffer 挂到全局。
if (typeof globalThis.Buffer === 'undefined') {
    globalThis.Buffer = bufferModule.Buffer;
}
