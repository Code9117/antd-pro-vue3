<template>
  <el-form
    v-if="!hybrid"
    ref="elFormRef"
    :model="formModel"
    :rules="formRules"
    @submit.prevent="handleSubmit"
    v-bind="restFormProps"
  >
    <slot></slot>
    <template v-for="group in schemaGroups" :key="group.key || group.list">
      <component :is="renderGroup(group)"></component>
    </template>
  </el-form>
  <div v-else>
    <slot></slot>
    <template v-for="group in schemaGroups" :key="group.key || group.list">
      <component :is="renderGroup(group)"></component>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, defineExpose, onMounted, ref, watch, toRefs, reactive } from 'vue';
import { ElForm } from 'element-plus';
import { fissionValue, fusionValue } from './valueAtomize';
import type { Schema, SchemaItem, SchemaGroup } from '../../shared/schema';
import { schemaItemToNode } from './schemaItemToNode';

interface Props {
  schema: Schema;
  hybrid?: boolean;
  formProps?: Record<string, any>;
  value?: Record<string, any>;
}

const props = withDefaults(defineProps<Props>(), {
  hybrid: false,
  formProps: () => ({}),
  value: () => ({})
});

const emit = defineEmits<{
  (e: 'update:value', value: Record<string, any>): void;
  (e: 'submit', value: Record<string, any>): void;
  (e: 'validate', result: boolean, values: Record<string, any>): void;
}>();

const elFormRef = ref<InstanceType<typeof ElForm> | null>(null);
const formModel = ref<Record<string, any>>(props.value);

// 处理剩余的formProps
const restFormProps = computed(() => {
  const { schema, hybrid, value, ...rest } = props.formProps;
  return rest;
});

// 将schema转换为groups
const schemaGroups = computed(() => {
  if (!Array.isArray(props.schema)) {
    return [];
  }

  return props.schema.map((item) => {
    if ('list' in item) {
      return item as SchemaGroup;
    }
    return {
      list: [item as SchemaItem]
    };
  });
});

// 生成表单规则
const formRules = computed(() => {
  const rules: Record<string, any[]> = {};

  schemaGroups.value.forEach((group) => {
    group.list.forEach((item) => {
      if (item.required || item.rules) {
        rules[item.key] = [];

        if (item.required) {
          rules[item.key].push({
            required: true,
            message: `${item.label || item.key} is required`,
            trigger: ['blur', 'change']
          });
        }

        if (item.rules && Array.isArray(item.rules)) {
          rules[item.key] = [...rules[item.key], ...item.rules];
        }
      }
    });
  });

  return rules;
});

// 渲染group
const renderGroup = (group: SchemaGroup) => {
  return () => {
    return group.list.map((item) => {
      if (!item.visible && item.hidden) {
        return null;
      }

      return schemaItemToNode(item, formModel.value, {
        onUpdate: (key: string, value: any) => {
          formModel.value[key] = value;
          emit('update:value', formModel.value);
        }
      });
    });
  };
};

// 处理提交
const handleSubmit = () => {
  if (!elFormRef.value) {
    emit('submit', formModel.value);
    return;
  }

  elFormRef.value.validate((valid, fields) => {
    if (valid) {
      emit('submit', formModel.value);
    }
    emit('validate', valid, formModel.value);
  });
};

// 暴露方法
const forceRefresh = () => {
  formModel.value = { ...formModel.value };
};

const validate = async () => {
  if (!elFormRef.value) {
    return true;
  }

  try {
    await elFormRef.value.validate();
    return true;
  } catch (error) {
    return false;
  }
};

const resetFields = () => {
  elFormRef.value?.resetFields();
  formModel.value = props.value;
};

const fission = (value: Record<string, any>) => {
  return fissionValue(value);
};

const fusion = (values: Record<string, any>) => {
  return fusionValue(values);
};

// 监听value变化
watch(() => props.value, (newValue) => {
  formModel.value = newValue;
}, { deep: true });

// 暴露组件方法
defineExpose({
  forceRefresh,
  validate,
  resetFields,
  fission,
  fusion,
  formModel
});
</script>