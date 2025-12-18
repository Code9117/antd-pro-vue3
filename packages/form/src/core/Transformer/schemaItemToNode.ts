/*
 * @Author: bobo 18077592212@163.com
 * @Date: 2025-12-18 14:25:22
 * @LastEditors: bobo 18077592212@163.com
 * @LastEditTime: 2025-12-18 19:06:58
 * @FilePath: /antd-pro-vue3/packages/form/src/core/Transformer/schemaItemToNode.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { createVNode } from 'vue';
import { ElFormItem } from 'element-plus';
import InnerComponents from '../../components/InnerComponents';

export function schemaItemToNode(
  schemaDict: any,
  fieldName: string,
  components: any = {},
  _globalState: any = {},
  configContext: any = {},
) {
  const schemaItem = schemaDict[fieldName];
  if (!schemaItem) return null;

  // 获取组件 - 优先使用传入的 components，然后是 InnerComponents，最后使用默认的 input 组件
  const componentType = schemaItem.type as keyof typeof InnerComponents;
  const Component = components[schemaItem.type] || InnerComponents[componentType] || InnerComponents.input;
  if (!Component) return null;

  // 渲染表单控件
  const renderControl = () => {
    const commonProps = {
      value: schemaDict[fieldName].value || schemaDict[fieldName].defaultValue,
      onChange: (value: any) => {
        schemaDict[fieldName].value = value;
        // 触发字段变化事件
        configContext.event?.emit('fieldChange', fieldName);
      },
      data: schemaItem.options || schemaItem.data,
      ...schemaItem.props
    };

    // 根据组件类型处理特殊属性
    switch (schemaItem.type) {
      case 'select':
      case 'multipleSelect':
        return createVNode(Component, {
          ...commonProps,
          placeholder: schemaItem.placeholder
        });

      case 'radio':
      case 'radioButton':
        return createVNode(Component, {
          ...commonProps
        });

      case 'checkbox':
        return createVNode(Component, {
          ...commonProps
        });

      case 'date':
      case 'datetime':
      case 'datePicker':
        return createVNode(Component, {
          ...commonProps,
          type: schemaItem.type === 'date' ? 'date' : 'datetime',
          placeholder: schemaItem.placeholder
        });

      case 'textarea':
        return createVNode(Component, {
          ...commonProps,
          type: 'textarea',
          placeholder: schemaItem.placeholder
        });

      default:
        return createVNode(Component, {
          ...commonProps,
          placeholder: schemaItem.placeholder
        });
    }
  };

  // 渲染表单项
  return createVNode(ElFormItem, {
    label: schemaItem.label,
    prop: fieldName,
    rules: schemaItem.rules,
    class: schemaItem.className,
    labelClass: schemaItem.labelClassName,
    wrapperClass: schemaItem.wrapperClassName
  }, {
    default: renderControl
  });
}