/**
 * Schema Factory - 配置工厂模式
 * 
 * 通过 TypeScript 对象展开模拟接口继承，将配置接口映射为 Designable 所需的 JSON Schema 片段。
 * 
 * 三层继承结构:
 * Layout (布局层) → FormElement (表单元素层) → Text (文本层)
 */

// ==================== Layout 层 ====================
// 对应接口：Layout - 基础布局配置
export const layoutSchema = {
  span: {
    title: '占据栏数',
    type: 'number',
    enum: [
      { label: '8 栏 (33%)', value: 8 },
      { label: '12 栏 (50%)', value: 12 },
      { label: '24 栏 (100%)', value: 24 },
    ],
    default: 24,
    'x-decorator': 'FormItem',
    'x-component': 'Select',
  },
  layout: {
    title: '布局模式',
    type: 'string',
    enum: [
      { label: '水平', value: 'horizontal' },
      { label: '垂直', value: 'vertical' },
    ],
    'x-decorator': 'FormItem',
    'x-component': 'Radio.Group',
    'x-component-props': {
      optionType: 'button',
    },
  },
};

// ==================== FormElement 层 ====================
// 对应接口：FormElement - 表单元素通用配置（继承 Layout）
export const formElementSchema = {
  ...layoutSchema,
  title: {
    title: '显示名称 (Title)',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
  name: {
    title: '表单名 (Name)',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
  placeholder: {
    title: '提示信息',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
  disabled: {
    title: '是否禁用',
    type: 'boolean',
    'x-decorator': 'FormItem',
    'x-component': 'Switch',
  },
  allowClear: {
    title: '允许清除',
    type: 'boolean',
    'x-decorator': 'FormItem',
    'x-component': 'Switch',
  },
  hidden: {
    title: '是否隐藏',
    type: 'boolean',
    'x-decorator': 'FormItem',
    'x-component': 'Switch',
  },
  classNames: {
    title: '自定义样式类',
    type: 'string',
    description: '多个类名用空格分隔',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
};

// ==================== Text 层 ====================
// 对应接口：Text - 文本输入特有配置（继承 FormElement）
export const textSchema = {
  ...formElementSchema,
  prefix: {
    title: '前缀文字',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
  suffix: {
    title: '后缀文字',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
  $change: {
    title: 'Change 事件标识',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
  $valid: {
    title: 'Valid 事件标识',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
};

// ==================== Option 层 ====================
// 对应接口：TOption - 选项类组件通用配置（继承 FormElement）
export const optionSchema = {
  ...formElementSchema,
  mode: {
    title: '选择模式',
    type: 'string',
    enum: [
      { label: '单选', value: 'single' },
      { label: '多选', value: 'multiple' },
    ],
    default: 'single',
    'x-decorator': 'FormItem',
    'x-component': 'Radio.Group',
    'x-component-props': {
      optionType: 'button',
    },
  },
  showSearch: {
    title: '支持搜索',
    type: 'boolean',
    'x-decorator': 'FormItem',
    'x-component': 'Switch',
  },
  datasource: {
    title: '静态选项数据',
    type: 'array',
    'x-decorator': 'FormItem',
    'x-component': 'DataSourceSetter',
  },
  $datasource: {
    title: '动态数据源 (API)',
    type: 'string',
    description: '输入后端接口标识，将覆盖静态选项',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
  $change: {
    title: 'Change 事件标识',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
};

// ==================== Date 层 ====================
// 对应接口：TTDateElement - 日期类组件通用配置（继承 FormElement）
export const dateElementSchema = {
  ...formElementSchema,
  picker: {
    title: '选择器类型',
    type: 'string',
    enum: [
      { label: '日期', value: 'date' },
      { label: '月份', value: 'month' },
      { label: '周', value: 'week' },
      { label: '年份', value: 'year' },
    ],
    default: 'date',
    'x-decorator': 'FormItem',
    'x-component': 'Select',
  },
  format: {
    title: '格式化 (Format)',
    type: 'string',
    description: '例如：YYYY-MM-DD 或 YYYY-MM-DD HH:mm:ss',
    default: 'YYYY-MM-DD',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
  $change: {
    title: 'Change 事件标识',
    type: 'string',
    'x-decorator': 'FormItem',
    'x-component': 'Input',
  },
};

// ==================== Checkbox 层 ====================
// 对应接口：TCheckbox - 复选框组件通用配置（基于 optionSchema 派生）
// 剔除 mode 属性（复选框天然是多选），添加 useCheckAll 开关
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { mode: _mode, ...baseOptionSchema } = optionSchema;

export const checkboxSchema = {
  ...baseOptionSchema,
  useCheckAll: {
    title: '启用全选',
    type: 'boolean',
    default: false,
    'x-decorator': 'FormItem',
    'x-component': 'Switch',
  },
};

// ==================== Table 层 ====================
// 对应接口：TTableColumn - 表格列配置对象结构
const tableColumnSchema = {
  type: 'object',
  properties: {
    // 列基础配置
    title: {
      title: '列名',
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    name: {
      title: '字段名',
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    width: {
      title: '列宽',
      type: 'number',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    // 控件类型联动机制
    type: {
      title: '控件类型',
      type: 'string',
      enum: [
        { label: '文本输入 (Input)', value: 'text' },
        { label: '下拉选择 (Select)', value: 'select' },
        { label: '日期选择 (Date)', value: 'date' },
      ],
      default: 'text',
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    // 下拉选项数据（仅当 type 为 select 时展示）
    datasource: {
      title: '选项数据',
      type: 'array',
      'x-decorator': 'FormItem',
      'x-component': 'DataSourceSetter',
      'x-reactions': {
        dependencies: ['.type'],
        fulfill: {
          state: {
            visible: '{{$deps[0] === "select"}}',
          },
        },
      },
    },
  },
};

// 对应接口：TTable - 表格组件配置
export const tableSchema = {
  ...formElementSchema,
  bordered: {
    title: '显示边框',
    type: 'boolean',
    default: true,
    'x-decorator': 'FormItem',
    'x-component': 'Switch',
  },
  canInsert: {
    title: '允许新增行',
    type: 'boolean',
    default: true,
    'x-decorator': 'FormItem',
    'x-component': 'Switch',
  },
  // 核心：将 columns 映射为右侧面板的可编辑数组
  columns: {
    title: '列配置',
    type: 'array',
    'x-decorator': 'FormItem',
    'x-component': 'ArrayItems',
    items: tableColumnSchema,
  },
};
