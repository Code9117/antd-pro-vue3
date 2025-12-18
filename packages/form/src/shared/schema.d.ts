/*
 * @Author: bobo 18077592212@163.com
 * @Date: 2025-12-18 14:24:39
 * @LastEditors: bobo 18077592212@163.com
 * @LastEditTime: 2025-12-18 18:58:12
 * @FilePath: /antd-pro-vue3/packages/form/src/shared/schema.d.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export interface SchemaItem {
  key: string;
  type: 'input' | 'select' | 'radio' | 'checkbox' | 'checkbox-group' | 'date' | 'time' | 'datetime' | 'textarea' | 'number' | 'switch' | 'slider' | 'rate' | 'upload' | 'treeSelect' | 'cascader' | 'transfer' | 'divider' | 'html';
  label?: string;
  placeholder?: string;
  required?: boolean;
  rules?: any[];
  defaultValue?: any;
  initialValue?: any;
  options?: Array<{
    label: string;
    value: any;
    disabled?: boolean;
  }>;
  props?: Record<string, any>;
  visible?: boolean;
  hidden?: boolean;
  colSpan?: number;
  className?: string;
  labelClassName?: string;
  wrapperClassName?: string;
  render?: (item: SchemaItem, formModel: any) => any;
  remoteData?: (globalState: any) => Promise<any>;
  linkage?: Array<{
    condition: any;
    action: any;
  }>;
  fusion?: (value: any) => any;
  fission?: (value: any) => any;
  value?: any;
  [key: string]: any;
}

export interface SchemaGroup {
  key?: string;
  title?: string;
  list: SchemaItem[] | string[];
  colSpan?: number;
  className?: string;
  render?: (items: any[], group: SchemaGroup, globalState: any) => any;
}

export type Schema = SchemaItem[] | SchemaGroup[] | Record<string, SchemaItem>;