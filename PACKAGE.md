# React to Vue3 迁移方案

## 1. 项目概述

当前项目是一个基于 React + TypeScript 的 Schema Form 组件库，使用 Ant Design 5.x 作为 UI 框架，采用 dumi 构建文档，lerna 进行 monorepo 管理。

## 2. 迁移目标

将现有 React 技术栈转换为 Vue3 技术栈，保持核心功能不变，同时利用 Vue3 的特性优化性能和开发体验。

## 3. 技术栈转换

| 分类 | React 技术栈 | Vue3 技术栈 |
|------|-------------|-------------|
| 框架 | React 18.x | Vue 3.3.x |
| 构建工具 | dumi | Vite + vitepress |
| UI 组件库 | Ant Design 5.x | Element Plus |
| 状态管理 | React Context + useState/useEffect | Vue Composition API + provide/inject |
| 表单处理 | Ant Design Form | Element Plus Form |
| 路由 | 无（组件库） | 无（组件库） |
| 测试框架 | Jest + React Testing Library | Vitest + Vue Test Utils |
| 开发语言 | TypeScript | TypeScript |

## 4. 项目结构调整

### 4.1 根目录结构

```
antd-pro-x/                    # 项目根目录
├── packages/                  # 组件包目录
│   ├── form/                  # 表单组件
│   │   ├── src/               # 源代码
│   │   ├── tests/             # 测试用例
│   │   ├── package.json       # 包配置
│   │   └── vite.config.ts     # Vite 配置
├── demo/                      # 演示项目
│   ├── vite-vue-demo/         # Vue3 演示项目
│   │   ├── src/               # 源代码
│   │   ├── index.html         # HTML 入口
│   │   └── vite.config.ts     # Vite 配置
├── docs/                      # 文档目录
│   ├── vitepress/             # VitePress 配置
│   └── ...                    # 文档内容
├── package.json               # 根配置
├── pnpm-workspace.yaml        # pnpm 工作区配置
└── tsconfig.json              # TypeScript 配置
```

### 4.2 组件目录结构

```
src/
├── components/                # 子组件
│   ├── ProCheckbox/          # 复选框组件
│   ├── ProRadio/             # 单选框组件
│   └── ...                   # 其他组件
├── core/                     # 核心逻辑
│   ├── Transformer/          # Schema 转换
│   │   ├── SchemaForm.vue    # 核心表单组件
│   │   ├── schemaItemToNode.ts # Schema 转节点
│   │   └── valueAtomize.ts   # 值处理
│   ├── Context/              # 上下文
│   ├── hooks/                # 自定义 Hooks
│   └── types/                # 类型定义
├── shared/                   # 共享工具
│   ├── helper.ts             # 辅助函数
│   ├── schema.d.ts           # Schema 类型
│   └── schemaTool.ts         # Schema 工具
└── index.ts                  # 入口文件
```

## 5. 核心组件迁移

### 5.1 SchemaForm 组件迁移

#### React 实现特点
- 使用 React Hooks: `useEffect`, `useMemo`, `useRef`, `useImperativeHandle`
- 使用 Ant Design Form 组件
- 使用 forwardRef 暴露组件实例方法
- 支持混合模式（hybrid）

#### Vue3 实现方案
- 使用 Vue Composition API
- 使用 Element Plus Form 组件
- 使用 `defineExpose` 暴露组件实例方法
- 保持混合模式支持

```vue
<!-- SchemaForm.vue -->
<template>
  <el-form
    v-if="!hybrid"
    ref="elFormRef"
    :model="formModel"
    :rules="formRules"
    @submit="handleSubmit"
    v-bind="restFormProps"
  >
    <slot></slot>
    <template v-for="group in schemaGroups" :key="group.key || group.list">
      <component :is="renderGroup(group)"></component>
    </template>
  </el-form>
  <div v-else>
    <slot></slot>
    <template v-for="group in schemaGroups" :key="group.key || group.list">
      <component :is="renderGroup(group)"></component>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, defineExpose, onMounted, ref, watch } from 'vue';
import { ElForm } from 'element-plus';
import schemaItemToNode from './schemaItemToNode';
import { fissionValue, fusionValue } from './valueAtomize';

// Props 定义
// ...

// 核心逻辑实现
// ...

// 暴露组件方法
defineExpose({
  forceRefresh,
  fusion,
  fission,
  // ...
});
</script>
```

### 5.2 Schema 转换逻辑迁移

- **schemaItemToNode**: 将 React.createElement 替换为 Vue 的 h 函数或组件渲染
- **valueAtomize**: 保持核心逻辑不变，调整类型定义
- **装饰器逻辑**: 将 React 装饰器模式转换为 Vue 的组合式函数

### 5.3 自定义 Hooks 迁移

| React Hook | Vue3 实现 |
|------------|-----------|
| usePrevious | 使用 `ref` + `watch` 实现 |
| useImperativeHandle | 使用 `defineExpose` 实现 |
| useState/useEffect | 使用 `ref`/`reactive` + `watch`/`onMounted` 等生命周期钩子 |

## 6. 构建工具调整

### 6.1 从 dumi 迁移到 VitePress

- 使用 VitePress 构建文档
- 配置 VitePress 主题和布局
- 迁移现有文档内容

### 6.2 组件库构建

- 使用 Vite 构建组件库
- 配置多入口输出
- 生成类型声明文件

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'AntdProSchemaForm',
      fileName: (format) => `antd-pro-schema-form.${format}.js`,
    },
    rollupOptions: {
      external: ['vue', 'element-plus'],
      output: {
        globals: {
          vue: 'Vue',
          'element-plus': 'ElementPlus',
        },
      },
    },
  },
});
```

## 7. 测试和文档迁移

### 7.1 测试框架迁移

- 从 Jest 迁移到 Vitest
- 从 React Testing Library 迁移到 Vue Test Utils
- 重写现有测试用例

### 7.2 文档迁移

- 将 Markdown 文档从 dumi 格式转换为 VitePress 格式
- 调整示例代码从 React 转换为 Vue3
- 保持文档结构和内容不变

## 8. 迁移步骤

### 阶段 1: 准备工作（1-2 天）
- 安装 Vue3 相关依赖
- 配置 Vite 和 VitePress
- 搭建 Vue3 演示项目

### 阶段 2: 核心组件迁移（3-5 天）
- 迁移 SchemaForm 核心组件
- 迁移 Schema 转换逻辑
- 迁移值处理逻辑

### 阶段 3: 子组件迁移（2-3 天）
- 迁移 ProCheckbox、ProRadio 等子组件
- 迁移自定义 Hooks

### 阶段 4: 构建和测试（2-3 天）
- 配置组件库构建
- 重写测试用例
- 调试和修复问题

### 阶段 5: 文档迁移（1-2 天）
- 迁移文档内容
- 调整示例代码
- 构建和发布文档

### 阶段 6: 集成测试（1-2 天）
- 验证组件功能完整性
- 性能测试
- 跨浏览器测试

## 9. 风险评估和应对策略

| 风险 | 应对策略 |
|------|----------|
| UI 组件库差异 | 详细对比 Ant Design 和 Element Plus 的 API，编写适配器或转换层 |
| 表单逻辑差异 | 深入理解两者的表单处理机制，重新实现核心表单逻辑 |
| 类型定义迁移 | 利用 TypeScript 特性，保持类型安全，逐步迁移类型定义 |
| 测试用例重写 | 优先迁移核心功能测试，确保关键路径正常工作 |

## 10. 收益分析

### 10.1 性能提升
- Vue3 的响应式系统基于 Proxy，性能优于 React 的 Virtual DOM 比较
- Vite 构建速度远快于 Webpack/dumi

### 10.2 开发体验提升
- Composition API 提供更灵活的代码组织方式
- 单文件组件（SFC）便于维护和开发
- 丰富的 IDE 支持（如 Volar）

### 10.3 生态系统
- Vue3 生态成熟，社区活跃
- Element Plus 提供完整的 UI 组件支持
- Vite 生态丰富，插件众多

## 11. 后续计划

- 优化组件性能，利用 Vue3 的编译优化特性
- 支持更多自定义组件和扩展点
- 完善文档和示例
- 提供更多 Schema 配置选项

## 12. 结论

本次迁移将现有 React 技术栈转换为 Vue3 技术栈，保持核心功能不变的同时，利用 Vue3 的特性提升性能和开发体验。迁移过程需要分阶段进行，重点关注核心组件和逻辑的迁移，确保迁移后的组件库质量和功能完整性。
