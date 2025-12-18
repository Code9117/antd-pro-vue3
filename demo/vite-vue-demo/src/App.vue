<template>
  <div class="app-container">
    <h1>Antd Pro Vue3 Schema Form Demo</h1>

    <div class="form-container">
      <h2>Basic Form</h2>
      <SchemaForm
        :schema="schema"
        v-model:value="formValue"
        @submit="handleSubmit"
        :formProps="{
          labelWidth: '120px',
          labelPosition: 'left'
        }"
      >
        <el-form-item>
          <el-button type="primary" native-type="submit">Submit</el-button>
          <el-button @click="handleReset">Reset</el-button>
        </el-form-item>
      </SchemaForm>

      <div class="form-result">
        <h3>Form Result:</h3>
        <pre>{{ JSON.stringify(formValue, null, 2) }}</pre>
      </div>
    </div>

    <div class="form-container">
      <h2>Grouped Form</h2>
      <SchemaForm
        :schema="groupedSchema"
        v-model:value="groupedFormValue"
        @submit="handleGroupedSubmit"
        :formProps="{
          labelWidth: '120px',
          labelPosition: 'left'
        }"
      >
        <el-form-item>
          <el-button type="primary" native-type="submit">Submit</el-button>
        </el-form-item>
      </SchemaForm>

      <div class="form-result">
        <h3>Grouped Form Result:</h3>
        <pre>{{ JSON.stringify(groupedFormValue, null, 2) }}</pre>
      </div>
    </div>

    <div class="form-container">
      <h2>Custom Render Form</h2>
      <SchemaForm
        :schema="customRenderSchema"
        v-model:value="customRenderFormValue"
        @submit="handleCustomRenderSubmit"
        :formProps="{
          labelWidth: '120px',
          labelPosition: 'left'
        }"
      >
        <el-form-item>
          <el-button type="primary" native-type="submit">Submit</el-button>
        </el-form-item>
      </SchemaForm>

      <div class="form-result">
        <h3>Custom Render Form Result:</h3>
        <pre>{{ JSON.stringify(customRenderFormValue, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SchemaForm } from '@antd-pro-vue3/form';
import type { Schema } from '@antd-pro-vue3/form';
import { ElButton, ElMessage } from 'element-plus';

// Basic Form
const formValue = ref({
  name: '',
  email: '',
  age: 18,
  gender: 'male',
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
    key: 'active',
    type: 'switch',
    label: 'Active'
  }
];

const handleSubmit = (value: any) => {
  ElMessage.success('Form submitted successfully!');
  console.log('Basic Form submitted:', value);
};

const handleReset = () => {
  formValue.value = {
    name: '',
    email: '',
    age: 18,
    gender: 'male',
    active: true
  };
  ElMessage.info('Form reset successfully!');
};

// Grouped Form
const groupedFormValue = ref({
  // Basic Info
  name: '',
  email: '',
  // Address Info
  address: '',
  city: '',
  country: ''
});

const groupedSchema: Schema = [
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
  }
];

const handleGroupedSubmit = (value: any) => {
  ElMessage.success('Grouped Form submitted successfully!');
  console.log('Grouped Form submitted:', value);
};

// Custom Render Form
const customRenderFormValue = ref({
  name: '',
  customValue: ''
});

const customRenderSchema: Schema = [
  {
    key: 'name',
    type: 'input',
    label: 'Name',
    required: true,
    placeholder: 'Please enter your name'
  },
  {
    key: 'custom',
    type: 'html',
    render: () => (
      <div class="custom-form-item">
        <h4>Custom Form Content</h4>
        <div class="custom-content">
          <p>This is a custom rendered form item.</p>
          <el-input
            v-model="customRenderFormValue.customValue"
            placeholder="Enter custom value"
            style="width: 300px;"
          />
          <ElButton
            type="success"
            @click="handleCustomButtonClick"
            style="margin-top: 10px;"
          >
            Custom Button
          </ElButton>
        </div>
      </div>
    )
  }
];

const handleCustomRenderSubmit = (value: any) => {
  ElMessage.success('Custom Render Form submitted successfully!');
  console.log('Custom Render Form submitted:', value);
};

const handleCustomButtonClick = () => {
  ElMessage.info('Custom button clicked!');
  console.log('Custom button clicked, current value:', customRenderFormValue.value.customValue);
};
</script>

<style scoped>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.form-container {
  background-color: #f5f7fa;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 30px;
}

.form-container h2 {
  margin-bottom: 20px;
  color: #303133;
  font-size: 18px;
  font-weight: 600;
}

.form-result {
  margin-top: 20px;
  padding: 15px;
  background-color: #ffffff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

.form-result h3 {
  margin-bottom: 10px;
  color: #303133;
  font-size: 16px;
  font-weight: 500;
}

.form-result pre {
  margin: 0;
  padding: 10px;
  background-color: #f0f2f5;
  border-radius: 4px;
  overflow-x: auto;
  font-family: 'Courier New', Courier, monospace;
  font-size: 14px;
}

.custom-form-item {
  margin-bottom: 20px;
}

.custom-form-item h4 {
  margin-bottom: 10px;
  color: #303133;
  font-size: 16px;
  font-weight: 500;
}

.custom-content {
  padding: 15px;
  background-color: #ffffff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

.custom-content p {
  margin-bottom: 10px;
  color: #606266;
}
</style>