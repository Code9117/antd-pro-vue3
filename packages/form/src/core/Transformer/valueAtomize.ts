/**
 * 将复杂对象拆分为原子值
 * @param schema 表单Schema定义
 * @param values 要拆分的对象
 * @returns 拆分后的原子值对象
 */
export function fissionValue(schema: any, values: any): any {
  if (!values) return {};

  const result: any = {};

  // 遍历 Schema，处理每个字段的值拆分
  Object.keys(schema).forEach((fieldName) => {
    const field = schema[fieldName];
    if (field.fission && values[fieldName] !== undefined) {
      result[fieldName] = field.fission(values[fieldName]);
    } else {
      result[fieldName] = values[fieldName];
    }
  });

  return result;
}

/**
 * 将原子值合并为复杂对象
 * @param schema 表单Schema定义
 * @param values 原子值对象
 * @returns 合并后的复杂对象
 */
export function fusionValue(schema: any, values: any): any {
  if (!values) return {};

  const result: any = {};

  // 遍历 Schema，处理每个字段的值融合
  Object.keys(schema).forEach((fieldName) => {
    const field = schema[fieldName];
    if (field.fusion && values[fieldName] !== undefined) {
      result[fieldName] = field.fusion(values[fieldName]);
    } else {
      result[fieldName] = values[fieldName];
    }
  });

  return result;
}