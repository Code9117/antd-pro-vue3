<template>
  <el-radio-group
    :model-value="modelValue"
    :class="className"
    :style="style"
    @change="handleChange"
    v-bind="restProps"
  >
    <el-radio
      v-for="option in data"
      :key="option.value"
      :label="option.value"
      :disabled="option.disabled"
    >
      {{ option.label }}
    </el-radio>
  </el-radio-group>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  modelValue: any;
  onChange?: (value: any) => void;
  className?: string;
  style?: any;
  data?: Array<{ label: string; value: any; disabled?: boolean }>;
  optionType?: 'radio' | 'button';
  [key: string]: any;
}>(), {
  optionType: 'radio',
  data: () => [],
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: any): void;
}>();

const restProps = computed(() => {
  const { modelValue, onChange, className, style, data, optionType, ...rest } = props;
  return rest;
});

const handleChange = (value: any) => {
  if (props.onChange) {
    props.onChange(value);
  }
  emit('update:modelValue', value);
};
</script>