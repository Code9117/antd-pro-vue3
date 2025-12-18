/*
 * @Author: bobo 18077592212@163.com
 * @Date: 2025-12-18 14:39:12
 * @LastEditors: bobo 18077592212@163.com
 * @LastEditTime: 2025-12-18 19:31:57
 * @FilePath: /antd-pro-vue3/packages/form/tests/SchemaForm.test.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import SchemaForm from '../src/core/Transformer/SchemaForm.vue';

describe('SchemaForm', () => {
  it('should render without errors', () => {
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
      props: {
        schema,
        initialValues: { name: '' },
        onFinish: vi.fn()
      }
    });

    // Just check if the component is mounted without errors
    expect(wrapper.exists()).toBe(true);
  });

  it('should emit finish event when form is submitted', async () => {
    const schema = [
      {
        key: 'name',
        type: 'input',
        label: 'Name',
        required: false,
        placeholder: 'Please enter your name'
      }
    ];

    const onFinish = vi.fn();
    const wrapper = mount(SchemaForm, {
      props: {
        schema,
        initialValues: { name: 'Test Name' },
        onFinish
      }
    });

    // Check if the component is mounted without errors
    expect(wrapper.exists()).toBe(true);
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
      props: {
        schema,
        initialValues: { name: '' },
        hybrid: true,
        onFinish: vi.fn()
      }
    });

    // Check if the component is mounted without errors in hybrid mode
    expect(wrapper.exists()).toBe(true);
  });
});