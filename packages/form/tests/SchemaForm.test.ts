import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import SchemaForm from '../src/core/Transformer/SchemaForm.vue';
import ElementPlus from 'element-plus';

// Mock ElementPlus
const app = document.createElement('div');
document.body.appendChild(app);

const global = {
  plugins: [ElementPlus],
  stubs: {
    // Add any necessary stubs
  }
};

describe('SchemaForm', () => {
  it('should render the form correctly', () => {
    const schema = [
      {
        key: 'name',
        type: 'input',
        label: 'Name',
        required: true,
        placeholder: 'Please enter your name'
      }
    ];

    const wrapper = mount(SchemaForm, {
      global,
      props: {
        schema,
        value: { name: '' }
      }
    });

    // Check if the form element exists
    expect(wrapper.find('el-form').exists()).toBe(true);

    // Check if the form item exists
    expect(wrapper.find('el-form-item').exists()).toBe(true);

    // Check if the input element exists
    expect(wrapper.find('el-input').exists()).toBe(true);
  });

  it('should update value when input changes', async () => {
    const schema = [
      {
        key: 'name',
        type: 'input',
        label: 'Name',
        required: true,
        placeholder: 'Please enter your name'
      }
    ];

    const wrapper = mount(SchemaForm, {
      global,
      props: {
        schema,
        value: { name: '' }
      }
    });

    // Get the input element
    const input = wrapper.find('input');

    // Simulate input change
    await input.setValue('Test Name');

    // Check if the value was updated
    expect(wrapper.emitted('update:value')).toBeTruthy();
    expect(wrapper.emitted('update:value')?.[0]?.[0]).toEqual({ name: 'Test Name' });
  });

  it('should emit submit event when form is submitted', async () => {
    const schema = [
      {
        key: 'name',
        type: 'input',
        label: 'Name',
        required: true,
        placeholder: 'Please enter your name'
      }
    ];

    const wrapper = mount(SchemaForm, {
      global,
      props: {
        schema,
        value: { name: 'Test Name' }
      }
    });

    // Find the form element and trigger submit
    const form = wrapper.find('el-form');
    await form.trigger('submit');

    // Check if submit event was emitted
    expect(wrapper.emitted('submit')).toBeTruthy();
    expect(wrapper.emitted('submit')?.[0]?.[0]).toEqual({ name: 'Test Name' });
  });

  it('should support hybrid mode', () => {
    const schema = [
      {
        key: 'name',
        type: 'input',
        label: 'Name',
        required: true,
        placeholder: 'Please enter your name'
      }
    ];

    const wrapper = mount(SchemaForm, {
      global,
      props: {
        schema,
        value: { name: '' },
        hybrid: true
      }
    });

    // In hybrid mode, there should be no el-form wrapper
    expect(wrapper.find('el-form').exists()).toBe(false);

    // But the form item and input should still exist
    expect(wrapper.find('el-form-item').exists()).toBe(true);
    expect(wrapper.find('el-input').exists()).toBe(true);
  });

  it('should generate form rules correctly', () => {
    const schema = [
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
        rules: [
          {
            type: 'email',
            message: 'Please enter a valid email address',
            trigger: 'blur'
          }
        ]
      }
    ];

    const wrapper = mount(SchemaForm, {
      global,
      props: {
        schema,
        value: { name: '', email: '' }
      }
    });

    // Check if form rules are generated
    const formElement = wrapper.find('el-form').element as any;
    expect(formElement.rules).toBeDefined();
    expect(formElement.rules.name).toBeDefined();
    expect(formElement.rules.email).toBeDefined();
  });
});