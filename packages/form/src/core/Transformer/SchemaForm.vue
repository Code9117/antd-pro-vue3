<template>
  <el-form
    v-if="!hybrid"
    ref="elFormRef"
    :model="formModel"
    :rules="computedRules"
    :initial-values="computedInitialValues"
    @submit.prevent="handleSubmit"
    v-bind="restFormProps"
  >
    <slot></slot>
    <template v-for="group in computedSchemaGroups" :key="group.key || group.list">
      <component :is="renderGroup(group)"></component>
    </template>
  </el-form>
  <div v-else>
    <slot></slot>
    <template v-for="group in computedSchemaGroups" :key="group.key || group.list">
      <component :is="renderGroup(group)"></component>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, defineExpose, onMounted, onUnmounted, ref, watch } from 'vue';
import { ElForm, FormInstance as ElFormInstance } from 'element-plus';
import { schemaItemToNode } from './schemaItemToNode';
import { fissionValue, fusionValue } from './valueAtomize';
import type { Schema, SchemaGroup } from '../../shared/schema';
import EventEmitter from '../Watcher/EventEmitter';

// Props 定义
interface Props {
  hybrid?: boolean;
  initialValues?: any;
  enableValueAtomize?: boolean;
  form?: ElFormInstance;
  components?: any;
  schema: Schema;
  schemaGroups?: SchemaGroup[];
  groupRender?: (items: any[], group: SchemaGroup, globalState: any) => any;
  groupsRender?: (child: any) => any;
  globalState?: any;
  onFinish?: (values: any) => void;
  onValuesChange?: (changedValues: any, allValues: any) => void;
  [key: string]: any;
}

const props = withDefaults(defineProps<Props>(), {
  hybrid: false,
  initialValues: () => ({}),
  enableValueAtomize: false,
  form: undefined,
  components: () => ({}),
  schemaGroups: undefined,
  groupRender: undefined,
  groupsRender: undefined,
  globalState: undefined,
  onFinish: undefined,
  onValuesChange: undefined
});

// Emits 定义
const emit = defineEmits<{
  (e: 'finish', values: any): void;
  (e: 'valuesChange', changedValues: any, allValues: any): void;
}>();

// Ref 定义
const elFormRef = ref<ElFormInstance | null>(null);
const forceRenderKey = ref(0);
const formModel = ref<any>({});
const configContextValue = ref({ event: new EventEmitter() });

// Props 解构
const {
  hybrid,
  initialValues: parentInitialValues,
  enableValueAtomize,
  form: outerFormInstance,
  components,
  schema,
  schemaGroups: defineSchemaGroups,
  groupRender,
  groupsRender,
  globalState,
  onFinish,
  onValuesChange,
  ...restFormProps
} = props;

// 计算属性：Schema 字典
const schemaDict = computed(() => {
  if (Array.isArray(schema)) {
    return schema.reduce((dict: any, item: any) => {
      dict[item.key] = item;
      return dict;
    }, {});
  } else {
    return schema;
  }
});

// 计算属性：Schema 分组
const computedSchemaGroups = computed(() => {
  if (defineSchemaGroups) {
    return defineSchemaGroups;
  } else {
    return [{
      list: Array.isArray(schema)
        ? schema.map((item: any) => item.key)
        : Object.keys(schema),
    }];
  }
});

// 计算属性：初始值
const computedInitialValues = computed(() => {
  if (!enableValueAtomize) return parentInitialValues;
  return fusionValue(schema as Schema, parentInitialValues || {});
});

// 计算属性：表单规则
const computedRules = computed(() => {
  const rules: any = {};
  Object.values(schemaDict.value).forEach((item: any) => {
    if (item.rules) {
      rules[item.key] = item.rules;
    }
  });
  return rules;
});

// 方法：获取表单实例
const getFormInstance = () => {
  return elFormRef.value || outerFormInstance;
};

// 方法：渲染表单项
const renderFormItem = (pickName: string) => {
  if (
    enableValueAtomize &&
    typeof schemaDict.value[pickName].fusion === 'function' &&
    schemaDict.value[pickName].initialValue !== undefined
  ) {
    // 装饰 initialValue
    schemaDict.value[pickName].initialValue = schemaDict.value[pickName].fusion(
      schemaDict.value[pickName].initialValue,
    );
  }
  return schemaItemToNode(
    schemaDict.value,
    pickName,
    components,
    globalState,
    configContextValue.value,
  );
};

// 方法：渲染表单项列表
const renderFormItemList = (group: SchemaGroup) => {
  return Object.values(group.list).map(renderFormItem);
};

// 方法：默认分组渲染
const defaultGroupRender = (formItemList: any[]) => {
  return formItemList;
};

// 方法：渲染分组
const renderGroup = (group: SchemaGroup) => {
  const render = group.render || groupRender || defaultGroupRender;
  return render(
    renderFormItemList(group),
    group,
    globalState,
  );
};

// 方法：提交处理
const handleSubmit = (values?: any) => {
  const formInstance = getFormInstance();
  if (formInstance) {
    formInstance.validate((valid, fields) => {
      if (valid) {
        if (enableValueAtomize) {
          onFinish?.(fissionValue(schema as Schema, fields));
        } else {
          onFinish?.(fields);
        }
      }
    });
  }
};

// 方法：强制刷新
const forceRefresh = () => {
  forceRenderKey.value++;
};

// 方法：值融合
const fusion = (values: any) => {
  return fusionValue(schema as Schema, values);
};

// 方法：值拆分
const fission = (values: any) => {
  return fissionValue(schema as Schema, values);
};

// 生命周期：挂载
onMounted(() => {
  // 初始化表单模型
  if (parentInitialValues) {
    formModel.value = { ...parentInitialValues };
  }

  // 监听字段变化事件
  if (hybrid && onValuesChange) {
    const unListen = configContextValue.value.event.on('fieldChange', (fieldName: string) => {
      if (outerFormInstance && outerFormInstance.model) {
        const allValues = outerFormInstance.model;
        onValuesChange({ [fieldName]: allValues[fieldName] }, allValues);
      }
    });

    onUnmounted(() => {
      unListen();
    });
  }
});

// 监听 globalState 变化
watch(() => globalState, (newState, oldState) => {
  if (newState !== oldState) {
    forceRefresh();
  }
}, { deep: true });

// 暴露组件方法
defineExpose({
  forceRefresh,
  fusion,
  fission,
  ...(elFormRef.value || {}),
});
</script>