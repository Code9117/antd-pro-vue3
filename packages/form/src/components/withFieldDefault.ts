/*
 * @Author: bobo 18077592212@163.com
 * @Date: 2025-12-18 19:02:02
 * @LastEditors: bobo 18077592212@163.com
 * @LastEditTime: 2025-12-18 19:09:05
 * @FilePath: /antd-pro-vue3/packages/form/src/components/withFieldDefault.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineComponent, h } from 'vue';

export default function withFieldDefault(
  Comp: any,
  defaultProps: any,
) {
  return defineComponent({
    name: `withFieldDefault_${Comp.name || 'Component'}`,
    props: {
      value: [String, Number, Boolean, Array, Object],
      onChange: Function,
    },
    setup(props, { attrs, slots, emit }) {
      // 合并默认属性和传入属性
      const mergedProps = () => {
        const defaults = typeof defaultProps === 'function' ? defaultProps(props) : defaultProps;
        return {
          ...defaults,
          ...props,
          ...attrs,
        };
      };

      return () => {
        return h(Comp, {
          ...mergedProps(),
          modelValue: props.value,
          'onUpdate:modelValue': (val: any) => {
            if (props.onChange) {
              props.onChange(val);
            }
            emit('update:modelValue', val);
          },
        }, slots);
      };
    },
  });
}