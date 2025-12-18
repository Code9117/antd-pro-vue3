import { h, createVNode } from 'vue';
import type { SchemaItem } from '../../shared/schema';
import { ElFormItem, ElInput, ElSelect, ElOption, ElRadioGroup, ElRadio, ElCheckbox, ElCheckboxGroup, ElDatePicker, ElTimePicker, ElInputNumber, ElSwitch } from 'element-plus';

interface RenderContext {
  onUpdate: (key: string, value: any) => void;
}

export function schemaItemToNode(item: SchemaItem, formModel: Record<string, any>, context: RenderContext) {
  // 如果有自定义render函数，使用它
  if (item.render) {
    return item.render(item, formModel);
  }

  // 渲染表单控件
  const renderControl = () => {
    const commonProps = {
      modelValue: formModel[item.key] || item.defaultValue,
      'onUpdate:modelValue': (value: any) => {
        context.onUpdate(item.key, value);
      },
      ...item.props
    };

    switch (item.type) {
      case 'input':
        return createVNode(ElInput, {
          ...commonProps,
          placeholder: item.placeholder
        });

      case 'textarea':
        return createVNode(ElInput, {
          ...commonProps,
          type: 'textarea',
          placeholder: item.placeholder
        });

      case 'select':
        return createVNode(ElSelect, {
          ...commonProps,
          placeholder: item.placeholder
        }, {
          default: () => item.options?.map(option =>
            createVNode(ElOption, {
              label: option.label,
              value: option.value,
              disabled: option.disabled
            })
          ) || []
        });

      case 'radio':
        return createVNode(ElRadioGroup, commonProps, {
          default: () => item.options?.map(option =>
            createVNode(ElRadio, {
              label: option.value,
              disabled: option.disabled
            }, { default: () => option.label })
          ) || []
        });

      case 'checkbox':
        return createVNode(ElCheckbox, {
          ...commonProps,
          label: item.label
        });

      case 'checkbox-group':
        return createVNode(ElCheckboxGroup, commonProps, {
          default: () => item.options?.map(option =>
            createVNode(ElCheckbox, {
              label: option.value,
              disabled: option.disabled
            }, { default: () => option.label })
          ) || []
        });

      case 'date':
        return createVNode(ElDatePicker, {
          ...commonProps,
          type: 'date',
          placeholder: item.placeholder
        });

      case 'time':
        return createVNode(ElTimePicker, {
          ...commonProps,
          placeholder: item.placeholder
        });

      case 'datetime':
        return createVNode(ElDatePicker, {
          ...commonProps,
          type: 'datetime',
          placeholder: item.placeholder
        });

      case 'number':
        return createVNode(ElInputNumber, commonProps);

      case 'switch':
        return createVNode(ElSwitch, commonProps);

      default:
        return createVNode(ElInput, {
          ...commonProps,
          placeholder: item.placeholder
        });
    }
  };

  // 渲染表单项
  return createVNode(ElFormItem, {
    label: item.label,
    prop: item.key,
    class: item.className,
    labelClass: item.labelClassName,
    wrapperClass: item.wrapperClassName
  }, {
    default: renderControl
  });
}