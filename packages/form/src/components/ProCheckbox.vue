<!--
 * @Author: bobo 18077592212@163.com
 * @Date: 2025-12-18 19:02:43
 * @LastEditors: bobo 18077592212@163.com
 * @LastEditTime: 2025-12-18 19:08:40
 * @FilePath: /antd-pro-vue3/packages/form/src/components/ProCheckbox.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-checkbox-group
    :model-value="modelValue"
    :class="className"
    :style="style"
    @change="handleChange"
    v-bind="restProps"
  >
    <el-checkbox
      v-for="option in data"
      :key="option.value"
      :label="option.value"
      :disabled="option.disabled"
    >
      {{ option.label }}
    </el-checkbox>
  </el-checkbox-group>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  modelValue: any[];
  onChange?: (value: any[]) => void;
  className?: string;
  style?: any;
  data?: Array<{ label: string; value: any; disabled?: boolean }>;
  [key: string]: any;
}>(), {
  modelValue: () => [],
  data: () => [],
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: any[]): void;
}>();

const restProps = computed(() => {
  const { modelValue, onChange, className, style, data, ...rest } = props;
  return rest;
});

const handleChange = (value: any[]) => {
  if (props.onChange) {
    props.onChange(value);
  }
  emit('update:modelValue', value);
};
</script>