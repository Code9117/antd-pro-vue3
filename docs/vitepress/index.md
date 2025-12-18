# Antd Pro Vue3

Vue3 Component Library based on antd-pro design.

## Features

- 🎨 **Modern UI Design**: Based on antd-pro design system
- 📦 **Comprehensive Components**: Rich set of components for building enterprise-level applications
- 🚀 **Vue3 + TypeScript**: Built with Vue3 and TypeScript for better type safety and development experience
- 🎯 **Schema Form**: Powerful schema-based form generation
- 🔧 **Flexible Configuration**: Highly customizable components with rich API
- 📱 **Responsive Design**: Works well on different screen sizes
- 📚 **Comprehensive Documentation**: Detailed documentation and examples

## Getting Started

### Installation

```bash
pnpm install @antd-pro-vue3/form element-plus
```

### Basic Usage

```vue
<template>
  <SchemaForm
    :schema="schema"
    v-model:value="formValue"
    @submit="handleSubmit"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';

const formValue = ref({});

const schema: Schema = [
  {
    key: 'name',
    type: 'input',
    label: 'Name',
    required: true,
    placeholder: 'Please enter your name'
  },
  {
    key: 'email',
    type: 'input',
    label: 'Email',
    required: true,
    placeholder: 'Please enter your email'
  },
  {
    key: 'submit',
    type: 'html',
    render: () => (
      <button type="submit">Submit</button>
    )
  }
];

const handleSubmit = (value: any) => {
  console.log('Form submitted:', value);
};
</script>
```

## Components

- [Schema Form](./components/schema-form/)

## Contributing

We welcome contributions to this project. Please read our [contributing guide](https://github.com) for more information.

## License

MIT License