import { config } from '@vue/test-utils';
import ElementPlus from 'element-plus';
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';

// 全局配置 Element Plus
config.global.plugins.push([ElementPlus, { locale: zhCn }]);

// 模拟全局对象
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
