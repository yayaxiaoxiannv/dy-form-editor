/**
 * Schema Factory - 配置工厂模式
 */

// ==================== Layout 层 ====================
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
export const formElementSchema = {
  ...layoutSchema,
  title: {
    title: '显示名称',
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
  disabled: {
    title: '是否禁用',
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
export const textSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置', // 【修复关键】：标题必须写在这里，CollapseItem 才会显示！
    'x-component': 'CollapseItem',
    properties: {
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
    },
  },
};

// ==================== Option 层 ====================
export const optionSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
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
      $datasource: {
        title: '动态数据源标识',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入数据源标识，如 dict_type',
        },
      },
    },
  },
  // 静态数据配置分组
  dataGroup: {
    type: 'void',
    title: '静态数据配置',
    'x-component': 'CollapseItem',
    properties: {
      datasource: {
        type: 'array',
        'x-component': 'ArrayItems',
        'x-decorator': 'FormItem',
        items: {
          type: 'object',
          'x-component': 'ArrayItems.Item',
          'x-component-props': {
            style: {
              padding: '12px',
              border: '1px solid #e8e8e8',
              marginBottom: '12px',
              borderRadius: '4px',
              backgroundColor: '#fafafa',
            },
          },
          properties: {
            // 结构隔离层：切断 ArrayItems.Item 默认的横向 Flex 布局，强制内部垂直排布
            layoutWrapper: {
              type: 'void',
              'x-component': 'Space',
              'x-component-props': {
                direction: 'vertical',
                style: { width: '100%' },
              },
              properties: {
                label: {
                  title: '显示名称',
                  type: 'string',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': {
                    layout: 'horizontal',
                    labelWidth: 70,     // 强制固定标签宽度
                    labelAlign: 'left', // 强制左对齐
                    colon: true,        // 显示冒号
                  },
                  'x-component': 'Input',
                  'x-component-props': {
                    placeholder: '请输入显示名称',
                  },
                },
                value: {
                  title: '实际值',
                  type: 'string',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': {
                    layout: 'horizontal',
                    labelWidth: 70,     // 与显示名称保持绝对一致
                    labelAlign: 'left',
                    colon: true,
                  },
                  'x-component': 'Input',
                  'x-component-props': {
                    placeholder: '请输入实际值',
                  },
                },
                // 操作按钮组
                actions: {
                  type: 'void',
                  'x-component': 'Space',
                  'x-component-props': {
                    style: {
                      width: '100%',
                      justifyContent: 'flex-start', // 按钮靠左排列，与输入框左侧对齐
                      marginTop: 4
                    },
                  },
                  properties: {
                    moveUp: {
                      type: 'void',
                      'x-component': 'ArrayItems.MoveUp',
                    },
                    moveDown: {
                      type: 'void',
                      'x-component': 'ArrayItems.MoveDown',
                    },
                    remove: {
                      type: 'void',
                      'x-component': 'ArrayItems.Remove',
                    },
                  },
                },
              },
            },
          },
        },
        properties: {
          add: {
            type: 'void',
            title: '添加选项',
            'x-component': 'ArrayItems.Addition',
            'x-component-props': {
              style: {
                marginBottom: 8,
              },
            },
          },
        },
      },
    },
  },
};

// ==================== Date 层 ====================
export const dateElementSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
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
        title: '格式化',
        type: 'string',
        description: '例如：YYYY-MM-DD',
        default: 'YYYY-MM-DD',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
      },
    },
  },
};

// ==================== Checkbox 层 ====================
export const checkboxSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      useCheckAll: {
        title: '启用全选',
        type: 'boolean',
        default: false,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
    },
  },
  dataGroup: optionSchema.dataGroup, // 复用 Option 的静态数据配置
};

// ==================== Table 层 ====================
export const tableSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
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
    },
  },
  columnGroup: {
    type: 'void',
    title: '数据列配置',
    'x-component': 'CollapseItem',
    properties: {
      columns: {
        type: 'array',
        'x-component': 'ArrayItems',
        'x-decorator': 'FormItem',
        items: {
          type: 'object',
          'x-component': 'ArrayItems.Item',
          'x-component-props': {
            style: {
              padding: '12px',
              border: '1px solid #e8e8e8',
              marginBottom: '12px',
              borderRadius: '4px',
              backgroundColor: '#fafafa',
            },
          },
          properties: {
            // 结构隔离层：切断 ArrayItems.Item 的默认横向布局
            layoutWrapper: {
              type: 'void',
              'x-component': 'Space',
              'x-component-props': {
                direction: 'vertical',
                style: { width: '100%' },
              },
              properties: {
                title: {
                  title: '列名称',
                  type: 'string',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': { layout: 'horizontal', labelWidth: 70, labelAlign: 'left', colon: true },
                  'x-component': 'Input',
                  'x-component-props': { placeholder: '列显示的标题' },
                },
                name: {
                  title: '字段名',
                  type: 'string',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': { layout: 'horizontal', labelWidth: 70, labelAlign: 'left', colon: true },
                  'x-component': 'Input',
                  'x-component-props': { placeholder: '数据字段' },
                },
                type: {
                  title: '控件类型',
                  type: 'string',
                  enum: [
                    { label: '文本输入 (Input)', value: 'text' },
                    { label: '下拉选择 (Select)', value: 'select' },
                    { label: '单选框 (Radio)', value: 'radio' },
                    { label: '复选框 (Checkbox)', value: 'checkbox' },
                    { label: '日期选择 (Date)', value: 'date' },
                  ],
                  default: 'text',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': { layout: 'horizontal', labelWidth: 70, labelAlign: 'left', colon: true },
                  'x-component': 'Select',
                },
                // 【核心机制】：高级配置弹窗。存储在列配置的 advancedProps 字段下
                advancedProps: {
                  type: 'object',
                  'x-component': 'ColumnAdvancedSetter', // 指向我们编写的高级设置器
                  'x-reactions': {
                    // 只有当同级（相对路径的上一级）的 type 字段是特定值时，才显示此配置入口
                    dependencies: ['.type'],
                    fulfill: {
                      state: {
                        visible: '{{ ["select", "radio", "checkbox"].includes($deps[0]) }}',
                      },
                    },
                  },
                },
                // 操作按钮组
                actions: {
                  type: 'void',
                  'x-component': 'Space',
                  'x-component-props': {
                    style: { width: '100%', justifyContent: 'flex-start', marginTop: 4 },
                  },
                  properties: {
                    moveUp: { type: 'void', 'x-component': 'ArrayItems.MoveUp' },
                    moveDown: { type: 'void', 'x-component': 'ArrayItems.MoveDown' },
                    remove: { type: 'void', 'x-component': 'ArrayItems.Remove' },
                  },
                },
              },
            },
          },
        },
        properties: {
          add: {
            type: 'void',
            title: '添加新列',
            'x-component': 'ArrayItems.Addition',
            'x-component-props': { style: { marginBottom: 8 } },
          },
        },
      },
    },
  },
};