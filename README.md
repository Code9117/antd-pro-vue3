# antd-pro-vue3

基于 antd-pro 设计理念的 Vue3 组件库，提供高质量、易用的组件，帮助开发者快速构建企业级应用。

## 项目简介

antd-pro-vue3 是一个基于 Vue3 开发的组件库，遵循 antd-pro 的设计规范，提供了一系列高质量、易用的组件。目前主要包含基于 Schema 的表单组件，后续将扩展更多企业级应用常用的组件。

### 主要特性

- 📦 基于 Vue3 + TypeScript 开发，提供完整的类型支持
- 🎨 遵循 antd-pro 设计规范，保持与 antd-pro 一致的视觉风格
- 🔧 提供基于 Schema 的表单生成器，简化表单开发
- 📝 完善的文档和示例
- ✅ 丰富的测试用例，确保组件质量

## 快速开始

### 安装

```bash
pnpm add @antd-pro-vue3/form
```

### 基本使用

```vue
<template>
  <SchemaForm
    :schema="schema"
    :initial-values="initialValues"
    @submit="handleSubmit"
  />
</template>

<script setup lang="ts">
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';

const schema: Schema = [
  {
    field: 'name',
    label: '姓名',
    type: 'input',
    required: true,
  },
  {
    field: 'age',
    label: '年龄',
    type: 'input-number',
    min: 0,
    max: 150,
  },
];

const initialValues = {
  name: '张三',
  age: 25,
};

const handleSubmit = (values: any) => {
  console.log('表单提交:', values);
};
</script>
```

## 使用例子

### 例子 1：基本表单

创建一个包含输入框、数字输入框和选择器的基本表单。

```vue
<template>
  <div style="max-width: 600px; margin: 0 auto;">
    <h2>基本表单示例</h2>
    <SchemaForm
      :schema="schema"
      :initial-values="initialValues"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';

const schema: Schema = [
  {
    field: 'username',
    label: '用户名',
    type: 'input',
    required: true,
    placeholder: '请输入用户名',
  },
  {
    field: 'age',
    label: '年龄',
    type: 'input-number',
    min: 18,
    max: 60,
    placeholder: '请输入年龄',
  },
  {
    field: 'gender',
    label: '性别',
    type: 'select',
    options: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' },
    ],
  },
  {
    field: 'agree',
    label: '同意协议',
    type: 'checkbox',
    required: true,
  },
];

const initialValues = {
  username: 'admin',
  age: 28,
  gender: 'male',
};

const handleSubmit = (values: any) => {
  console.log('表单提交:', values);
  alert('表单提交成功！');
};
</script>
```

### 例子 2：带验证规则的表单

创建一个带有自定义验证规则的表单，包括邮箱验证和密码强度验证。

```vue
<template>
  <div style="max-width: 600px; margin: 0 auto;">
    <h2>带验证规则的表单</h2>
    <SchemaForm
      :schema="schema"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';

const schema: Schema = [
  {
    field: 'email',
    label: '邮箱',
    type: 'input',
    required: true,
    placeholder: '请输入邮箱',
    validateRules: [
      {
        type: 'email',
        message: '请输入有效的邮箱地址',
      },
    ],
  },
  {
    field: 'password',
    label: '密码',
    type: 'input-password',
    required: true,
    placeholder: '请输入密码',
    validateRules: [
      {
        min: 6,
        max: 20,
        message: '密码长度应在 6-20 个字符之间',
      },
      {
        pattern: /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        message: '密码必须包含大小写字母和数字',
      },
    ],
  },
  {
    field: 'confirmPassword',
    label: '确认密码',
    type: 'input-password',
    required: true,
    placeholder: '请再次输入密码',
    validateRules: [
      {
        validator: (rule, value, callback, formInstance) => {
          if (value && value !== formInstance.getFieldValue('password')) {
            callback(new Error('两次输入的密码不一致'));
          } else {
            callback();
          }
        },
      },
    ],
  },
];

const handleSubmit = (values: any) => {
  console.log('表单提交:', values);
  alert('注册成功！');
};
</script>
```

### 例子 3：动态表单

创建一个可以动态添加和删除表单项的表单，用于收集用户的多个联系方式。

```vue
<template>
  <div style="max-width: 600px; margin: 0 auto;">
    <h2>动态表单示例</h2>
    <SchemaForm
      :schema="schema"
      :initial-values="initialValues"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';

const contacts = ref([
  { type: 'email', value: '' },
]);

const schema: Schema = [
  {
    field: 'name',
    label: '姓名',
    type: 'input',
    required: true,
    placeholder: '请输入姓名',
  },
  {
    field: 'contacts',
    label: '联系方式',
    type: 'array',
    items: [
      {
        field: 'type',
        label: '类型',
        type: 'select',
        options: [
          { label: '邮箱', value: 'email' },
          { label: '手机', value: 'phone' },
        ],
      },
      {
        field: 'value',
        label: '值',
        type: 'input',
        required: true,
        placeholder: '请输入联系方式',
      },
    ],
    operations: {
      add: {
        text: '添加联系方式',
      },
      remove: {
        text: '删除',
      },
    },
  },
  {
    field: 'address',
    label: '地址',
    type: 'input-textarea',
    placeholder: '请输入地址',
    rows: 4,
  },
];

const initialValues = {
  name: '李四',
  contacts: [
    { type: 'email', value: 'lisi@example.com' },
    { type: 'phone', value: '13800138000' },
  ],
  address: '北京市朝阳区',
};

const handleSubmit = (values: any) => {
  console.log('表单提交:', values);
  alert('提交成功！共收集了 ' + values.contacts.length + ' 个联系方式');
};
</script>
```

## 开发指南

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

### 构建组件

```bash
pnpm build
```

### 运行测试

```bash
pnpm test
```

### 运行类型检查

```bash
pnpm typecheck
```

### 运行 lint

```bash
pnpm lint
```

## 项目结构

```
antd-pro-vue3/
├── packages/              # 组件包
│   └── form/             # 表单组件
│       ├── src/          # 源代码
│       ├── tests/        # 测试用例
│       └── package.json  # 组件包配置
├── docs/                 # 文档
├── demo/                 # 示例
├── package.json          # 项目配置
└── tsconfig.json         # TypeScript 配置
```

## 许可证

MIT
