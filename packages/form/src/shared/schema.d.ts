export interface SchemaItem {
  key: string;
  type: 'input' | 'select' | 'radio' | 'checkbox' | 'date' | 'time' | 'datetime' | 'textarea' | 'number' | 'switch' | 'slider' | 'rate' | 'upload' | 'treeSelect' | 'cascader' | 'transfer' | 'divider' | 'html';
  label?: string;
  placeholder?: string;
  required?: boolean;
  rules?: any[];
  defaultValue?: any;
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
  [key: string]: any;
}

export interface SchemaGroup {
  key?: string;
  title?: string;
  list: SchemaItem[];
  colSpan?: number;
  className?: string;
}

export type Schema = SchemaItem[] | SchemaGroup[];