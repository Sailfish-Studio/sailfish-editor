import React from 'react';
// @why 早期用 require('@sailfish/paint') 做懒加载（油漆桶编辑器依赖重）。ESM 里没有同步
// require，用 * as 命名空间导入让 reducer 与组件都能拿到；代码分割交给打包器。
import * as realScratchPaint from '@sailfish/paint';

const getRealScratchPaint = () => realScratchPaint;

const PaintEditor = props => React.createElement(getRealScratchPaint().default, props);

let hasSetupReducer = false;
const ScratchPaintReducer = (state, action) => {
    if (!hasSetupReducer && action.type === '@sailfish/editor/navigation/ACTIVATE_TAB' && action.activeTabIndex === 1) {
        hasSetupReducer = true;
    }
    if (hasSetupReducer) {
        return getRealScratchPaint().ScratchPaintReducer(state, action);
    }
    return {};
};

export {
    PaintEditor as default,
    ScratchPaintReducer
};
