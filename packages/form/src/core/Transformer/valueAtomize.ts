/**
 * 将复杂对象拆分为原子值
 * @param value 要拆分的对象
 * @returns 拆分后的原子值对象
 */
export function fissionValue(value: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};

  const traverse = (obj: any, prefix: string = '') => {
    if (obj === null || obj === undefined) {
      return;
    }

    if (typeof obj !== 'object') {
      result[prefix] = obj;
      return;
    }

    if (Array.isArray(obj)) {
      obj.forEach((item, index) => {
        traverse(item, `${prefix}[${index}]`);
      });
    } else {
      Object.keys(obj).forEach(key => {
        const newKey = prefix ? `${prefix}.${key}` : key;
        traverse(obj[key], newKey);
      });
    }
  };

  traverse(value);
  return result;
}

/**
 * 将原子值合并为复杂对象
 * @param values 原子值对象
 * @returns 合并后的复杂对象
 */
export function fusionValue(values: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};

  Object.keys(values).forEach(key => {
    const value = values[key];
    const keys = key.split('.');
    let current = result;

    keys.forEach((k, index) => {
      // 处理数组情况，如 key[0]
      const arrayMatch = k.match(/^(\w+)\[(\d+)\]$/);
      if (arrayMatch) {
        const arrayKey = arrayMatch[1];
        const arrayIndex = parseInt(arrayMatch[2], 10);

        if (!current[arrayKey]) {
          current[arrayKey] = [];
        }

        if (index === keys.length - 1) {
          current[arrayKey][arrayIndex] = value;
        } else {
          if (!current[arrayKey][arrayIndex]) {
            current[arrayKey][arrayIndex] = {};
          }
          current = current[arrayKey][arrayIndex];
        }
      } else {
        // 处理普通对象情况
        if (index === keys.length - 1) {
          current[k] = value;
        } else {
          if (!current[k]) {
            current[k] = {};
          }
          current = current[k];
        }
      }
    });
  });

  return result;
}