/*
 * @Author: bobo 18077592212@163.com
 * @Date: 2025-12-18 19:03:08
 * @LastEditors: bobo 18077592212@163.com
 * @LastEditTime: 2025-12-18 19:04:58
 * @FilePath: /antd-pro-vue3/packages/form/src/components/InnerComponents.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { ElInput, ElSelect, ElSwitch, ElTreeSelect, ElDatePicker, ElInputNumber } from 'element-plus';
import ProRadio from './ProRadio.vue';
import ProCheckbox from './ProCheckbox.vue';
import withFieldDefault from './withFieldDefault';

// ProSelect 组件
const ProSelect = withFieldDefault(ElSelect, (props: any) => ({
  filterable: true,
  filterMethod: (query: string, option: any) => {
    return option.label.toLowerCase().includes(query.toLowerCase());
  },
  options: props.data,
}));

// ProMultipleSelect 组件
const ProMultipleSelect = withFieldDefault(ElSelect, (props: any) => ({
  filterable: true,
  multiple: true,
  filterMethod: (query: string, option: any) => {
    return option.label.toLowerCase().includes(query.toLowerCase());
  },
  options: props.data,
}));

// ProTreeSelect 组件
const ProTreeSelect = withFieldDefault(ElTreeSelect, (props: any) => ({
  data: props.data,
  showCheckbox: true,
  checkStrategy: 'parent',
  checkStrictly: true,
  filterable: true,
  multiple: true,
}));

// ProDatePicker 组件
const ProDatePicker = withFieldDefault(ElDatePicker, {
  type: 'datetime',
  format: 'YYYY-MM-DD HH:mm:ss',
  valueFormat: 'YYYY-MM-DD HH:mm:ss',
});

// ProDateRangePicker 组件
const ProDateRangePicker = withFieldDefault(ElDatePicker, {
  type: 'daterange',
  format: 'YYYY-MM-DD',
  valueFormat: 'YYYY-MM-DD',
});

// ProDateTimeRangePicker 组件
const ProDateTimeRangePicker = withFieldDefault(ElDatePicker, {
  type: 'datetimerange',
  format: 'YYYY-MM-DD HH:mm:ss',
  valueFormat: 'YYYY-MM-DD HH:mm:ss',
});

// ProTimeRangePicker 组件
const ProTimeRangePicker = withFieldDefault(ElDatePicker, {
  type: 'datetimerange',
  format: 'YYYY-MM-DD HH:mm:ss',
  valueFormat: 'YYYY-MM-DD HH:mm:ss',
});

// ProSwitch 组件
const ProSwitch = withFieldDefault(ElSwitch, {});

// ProRadioButton 组件
const ProRadioButton = withFieldDefault(ProRadio, (props: any) => ({
  optionType: 'button',
  options: props.data,
}));

// 内部组件映射表
const InnerComponents = {
  // 基础输入组件
  input: ElInput,
  textarea: ElInput,
  inputNumber: ElInputNumber,

  // 选择组件
  select: ProSelect,
  multipleSelect: ProMultipleSelect,
  treeSelect: ProTreeSelect,

  // 单选组件
  radio: ProRadio,
  radioButton: ProRadioButton,

  // 复选组件
  checkbox: ProCheckbox,

  // 日期组件
  datePicker: ProDatePicker,
  dateRangePicker: ProDateRangePicker,
  dateTimeRangePicker: ProDateTimeRangePicker,
  timeRangePicker: ProTimeRangePicker,

  // 开关组件
  switch: ProSwitch,
};

// 组件注册函数
export function registerComponent(component: any) {
  if (component.name) {
    (InnerComponents as any)[component.name] = component;
  }
}

export function registerComponents(components: Record<string, any>) {
  Object.assign(InnerComponents, components);
}

export default InnerComponents;