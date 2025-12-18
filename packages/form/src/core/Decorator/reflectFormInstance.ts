/*
 * @Author: bobo 18077592212@163.com
 * @Date: 2025-12-18 18:54:09
 * @LastEditors: bobo 18077592212@163.com
 * @LastEditTime: 2025-12-18 18:58:54
 * @FilePath: /antd-pro-vue3/packages/form/src/core/Decorator/reflectFormInstance.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import type { Schema, SchemaItem } from '../../shared/schema';

export default function reflectFormInstance(
  shadowFormInstance: any,
  realFormInstance: any,
  schema: Schema,
) {
  if (!realFormInstance) return;

  // 将 schema 转换为对象形式以便于访问
  const schemaObject = Array.isArray(schema)
    ? schema.reduce((obj, item) => {
        // 只处理 SchemaItem 类型的元素，跳过 SchemaGroup 类型的元素
        if ('type' in item && 'key' in item && item.key) {
          obj[item.key] = item as SchemaItem;
        }
        return obj;
      }, {} as Record<string, SchemaItem>)
    : schema;

  // 保存原始方法
  const originalGetValue = realFormInstance.getFieldValue;
  const originalGetValues = realFormInstance.getFieldsValue;
  const originalSetValue = realFormInstance.setFieldValue;
  const originalSetValues = realFormInstance.setFieldsValue;

  // 装饰 getFieldValue 方法
  shadowFormInstance.getFieldValue = (name: string | string[]) => {
    const value = originalGetValue.call(realFormInstance, name);
    // 增强逻辑：处理值拆分
    if (typeof name === 'string') {
      const fieldSchema = schemaObject[name];
      if (fieldSchema && fieldSchema.fission) {
        return fieldSchema.fission(value);
      }
    }
    return value;
  };

  // 装饰 getFieldsValue 方法
  shadowFormInstance.getFieldsValue = () => {
    const values = originalGetValues.call(realFormInstance);
    // 增强逻辑：处理所有字段的值拆分
    const result: any = {};
    Object.keys(values).forEach((key) => {
      const fieldSchema = schemaObject[key];
      if (fieldSchema && fieldSchema.fission) {
        result[key] = fieldSchema.fission(values[key]);
      } else {
        result[key] = values[key];
      }
    });
    return result;
  };

  // 装饰 setFieldValue 方法
  shadowFormInstance.setFieldValue = (name: string, value: any) => {
    // 增强逻辑：处理值融合
    const fieldSchema = schemaObject[name];
    const processedValue = fieldSchema && fieldSchema.fusion ? fieldSchema.fusion(value) : value;
    return originalSetValue.call(realFormInstance, name, processedValue);
  };

  // 装饰 setFieldsValue 方法
  shadowFormInstance.setFieldsValue = (values: any) => {
    // 增强逻辑：处理所有字段的值融合
    const processedValues: any = {};
    Object.keys(values).forEach((key) => {
      const fieldSchema = schemaObject[key];
      processedValues[key] = fieldSchema && fieldSchema.fusion ? fieldSchema.fusion(values[key]) : values[key];
    });
    return originalSetValues.call(realFormInstance, processedValues);
  };
}