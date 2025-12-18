# Schema Form

A powerful schema-based form component for Vue3, based on antd-pro design.

## Features

- 🎯 **Schema-driven**: Generate forms from JSON schema
- 📦 **Rich Components**: Support various form controls
- 🎨 **Customizable**: Highly customizable form items
- 🚀 **Vue3 + TypeScript**: Built with Vue3 and TypeScript
- 🔧 **Flexible Validation**: Support custom validation rules
- 📱 **Responsive Design**: Works well on different screen sizes
- 🔄 **Two-way Binding**: Support v-model for form values

## Basic Usage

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

const formValue = ref({
  name: '',
  email: ''
});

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
    placeholder: 'Please enter your email',
    rules: [
      {
        type: 'email',
        message: 'Please enter a valid email address',
        trigger: 'blur'
      }
    ]
  },
  {
    key: 'age',
    type: 'number',
    label: 'Age',
    placeholder: 'Please enter your age',
    props: {
      min: 0,
      max: 120
    }
  },
  {
    key: 'gender',
    type: 'radio',
    label: 'Gender',
    options: [
      { label: 'Male', value: 'male' },
      { label: 'Female', value: 'female' }
    ]
  },
  {
    key: 'submit',
    type: 'html',
    render: () => (
      <el-button type="primary" native-type="submit">Submit</el-button>
    )
  }
];

const handleSubmit = (value: any) => {
  console.log('Form submitted:', value);
};
</script>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `schema` | `Schema` | `[]` | The schema definition for the form |
| `value` | `Record<string, any>` | `{}` | The initial value of the form |
| `hybrid` | `boolean` | `false` | Whether to use hybrid mode (without form wrapper) |
| `formProps` | `Record<string, any>` | `{}` | Additional props for the form component |

## Schema Definition

### SchemaItem

```typescript
interface SchemaItem {
  key: string; // Field key
  type: string; // Field type
  label?: string; // Field label
  placeholder?: string; // Placeholder text
  required?: boolean; // Whether the field is required
  rules?: any[]; // Validation rules
  defaultValue?: any; // Default value
  options?: Array<{
    label: string; // Option label
    value: any; // Option value
    disabled?: boolean; // Whether the option is disabled
  }>;
  props?: Record<string, any>; // Additional props for the control
  visible?: boolean; // Whether the field is visible
  hidden?: boolean; // Whether the field is hidden
  colSpan?: number; // Column span in grid layout
  className?: string; // Additional class name
  labelClassName?: string; // Additional class name for the label
  wrapperClassName?: string; // Additional class name for the wrapper
  render?: (item: SchemaItem, formModel: any) => any; // Custom render function
  [key: string]: any; // Additional properties
}
```

### SchemaGroup

```typescript
interface SchemaGroup {
  key?: string; // Group key
  title?: string; // Group title
  list: SchemaItem[]; // List of schema items
  colSpan?: number; // Column span in grid layout
  className?: string; // Additional class name
}
```

### Schema Types

The following schema types are supported:

- `input`: Text input
- `textarea`: Textarea
- `select`: Select box
- `radio`: Radio group
- `checkbox`: Checkbox
- `checkbox-group`: Checkbox group
- `date`: Date picker
- `time`: Time picker
- `datetime`: DateTime picker
- `number`: Number input
- `switch`: Switch
- `html`: Custom HTML content

## Events

| Event | Type | Description |
|-------|------|-------------|
| `update:value` | `(value: Record<string, any>) => void` | Emitted when the form value changes |
| `submit` | `(value: Record<string, any>) => void` | Emitted when the form is submitted |
| `validate` | `(result: boolean, values: Record<string, any>) => void` | Emitted when form validation is triggered |

## Methods

You can access the component methods using a ref:

```vue
<template>
  <SchemaForm ref="formRef" :schema="schema" />
  <button @click="handleValidate">Validate</button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SchemaForm } from '@antd-pro-vue3/form';

const formRef = ref<InstanceType<typeof SchemaForm> | null>(null);

const handleValidate = async () => {
  if (formRef.value) {
    const isValid = await formRef.value.validate();
    console.log('Validation result:', isValid);
  }
};
</script>
```

### Available Methods

- `validate(): Promise<boolean>` - Validate the form
- `resetFields(): void` - Reset form fields
- `forceRefresh(): void` - Force refresh the form
- `fission(value: Record<string, any>): Record<string, any>` - Split complex object into atomic values
- `fusion(values: Record<string, any>): Record<string, any>` - Merge atomic values into complex object

## Advanced Usage

### Custom Render

You can use the `render` property to customize the rendering of a form item:

```vue
<template>
  <SchemaForm
    :schema="schema"
    v-model:value="formValue"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';
import { ElButton } from 'element-plus';

const formValue = ref({});

const schema: Schema = [
  {
    key: 'custom',
    type: 'html',
    render: () => (
      <div class="custom-form-item">
        <h3>Custom Form Item</h3>
        <ElButton type="primary" @click="handleCustomClick">Click Me</ElButton>
      </div>
    )
  }
];

const handleCustomClick = () => {
  console.log('Custom button clicked!');
};
</script>
```

### Hybrid Mode

In hybrid mode, the form component will not render a form wrapper, allowing you to integrate it into an existing form:

```vue
<template>
  <el-form ref="elFormRef" :model="formValue" @submit.prevent="handleSubmit">
    <SchemaForm
      :schema="schema"
      :hybrid="true"
      v-model:value="formValue"
    />
    <el-form-item>
      <el-button type="primary" native-type="submit">Submit</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElForm } from 'element-plus';
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';

const elFormRef = ref<InstanceType<typeof ElForm> | null>(null);
const formValue = ref({});

const schema: Schema = [
  {
    key: 'name',
    type: 'input',
    label: 'Name',
    required: true
  }
];

const handleSubmit = () => {
  elFormRef.value?.validate((valid, fields) => {
    if (valid) {
      console.log('Form submitted:', formValue.value);
    }
  });
};
</script>
```

## API Reference

### Props

#### `schema`

- **Type**: `Schema`
- **Default**: `[]`
- **Description**: The schema definition for the form.

#### `value`

- **Type**: `Record<string, any>`
- **Default**: `{}`
- **Description**: The initial value of the form.

#### `hybrid`

- **Type**: `boolean`
- **Default**: `false`
- **Description**: Whether to use hybrid mode (without form wrapper).

#### `formProps`

- **Type**: `Record<string, any>`
- **Default**: `{}`
- **Description**: Additional props for the form component.

### Events

#### `update:value`

- **Type**: `(value: Record<string, any>) => void`
- **Description**: Emitted when the form value changes.

#### `submit`

- **Type**: `(value: Record<string, any>) => void`
- **Description**: Emitted when the form is submitted.

#### `validate`

- **Type**: `(result: boolean, values: Record<string, any>) => void`
- **Description**: Emitted when form validation is triggered.

### Methods

#### `validate()`

- **Returns**: `Promise<boolean>`
- **Description**: Validate the form and return the result.

#### `resetFields()`

- **Returns**: `void`
- **Description**: Reset all form fields to their initial values.

#### `forceRefresh()`

- **Returns**: `void`
- **Description**: Force refresh the form to re-render all form items.

#### `fission(value: Record<string, any>)`

- **Parameters**: `value` - The complex object to split
- **Returns**: `Record<string, any>` - The split atomic values
- **Description**: Split a complex object into atomic values.

#### `fusion(values: Record<string, any>)`

- **Parameters**: `values` - The atomic values to merge
- **Returns**: `Record<string, any>` - The merged complex object
- **Description**: Merge atomic values into a complex object.

## Examples

### Form with Multiple Field Types

```vue
<template>
  <SchemaForm
    :schema="schema"
    v-model:value="formValue"
    @submit="handleSubmit"
    :formProps="{
      labelPosition: 'top',
      labelWidth: '100px'
    }"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';

const formValue = ref({
  name: '',
  email: '',
  age: 18,
  gender: 'male',
  hobbies: [],
  birthday: null,
  time: null,
  active: true
});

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
    placeholder: 'Please enter your email',
    rules: [
      {
        type: 'email',
        message: 'Please enter a valid email address',
        trigger: 'blur'
      }
    ]
  },
  {
    key: 'age',
    type: 'number',
    label: 'Age',
    placeholder: 'Please enter your age',
    props: {
      min: 0,
      max: 120
    }
  },
  {
    key: 'gender',
    type: 'radio',
    label: 'Gender',
    options: [
      { label: 'Male', value: 'male' },
      { label: 'Female', value: 'female' }
    ]
  },
  {
    key: 'hobbies',
    type: 'checkbox-group',
    label: 'Hobbies',
    options: [
      { label: 'Reading', value: 'reading' },
      { label: 'Sports', value: 'sports' },
      { label: 'Music', value: 'music' },
      { label: 'Travel', value: 'travel' }
    ]
  },
  {
    key: 'birthday',
    type: 'date',
    label: 'Birthday',
    placeholder: 'Please select your birthday'
  },
  {
    key: 'time',
    type: 'time',
    label: 'Time',
    placeholder: 'Please select a time'
  },
  {
    key: 'active',
    type: 'switch',
    label: 'Active'
  },
  {
    key: 'submit',
    type: 'html',
    render: () => (
      <el-button type="primary" native-type="submit">Submit</el-button>
    )
  }
];

const handleSubmit = (value: any) => {
  console.log('Form submitted:', value);
};
</script>
```

### Grouped Form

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

const formValue = ref({
  // Basic Information
  name: '',
  email: '',
  // Address Information
  address: '',
  city: '',
  country: ''
});

const schema: Schema = [
  {
    key: 'basic-info',
    title: 'Basic Information',
    list: [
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
        placeholder: 'Please enter your email',
        rules: [
          {
            type: 'email',
            message: 'Please enter a valid email address',
            trigger: 'blur'
          }
        ]
      }
    ]
  },
  {
    key: 'address-info',
    title: 'Address Information',
    list: [
      {
        key: 'address',
        type: 'input',
        label: 'Address',
        placeholder: 'Please enter your address'
      },
      {
        key: 'city',
        type: 'input',
        label: 'City',
        placeholder: 'Please enter your city'
      },
      {
        key: 'country',
        type: 'select',
        label: 'Country',
        placeholder: 'Please select your country',
        options: [
          { label: 'China', value: 'china' },
          { label: 'United States', value: 'usa' },
          { label: 'United Kingdom', value: 'uk' },
          { label: 'Canada', value: 'canada' }
        ]
      }
    ]
  },
  {
    key: 'submit',
    type: 'html',
    render: () => (
      <el-button type="primary" native-type="submit">Submit</el-button>
    )
  }
];

const handleSubmit = (value: any) => {
  console.log('Form submitted:', value);
};
</script>
```