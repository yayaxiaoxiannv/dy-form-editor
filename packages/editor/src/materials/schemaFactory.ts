/**
 * Schema Factory - 配置工厂模式
 */

// ==================== 已扩展数据源方法名注册表 ====================
/**
 * 可在此处注册项目中的公共数据源方法名。
 * 注册后，这些方法名会出现在设计器「已扩展数据源」下拉选项中，
 * 实际方法实现由业务端通过 DynamicForm 的 dataSources prop 注入。
 *
 * 格式：{ label: '方法描述', value: '方法名' }
 * 示例：{ label: '获取部门列表', value: 'getDeptList' }
 */
export const EXT_DATASOURCE_OPTIONS: Array<{ label: string; value: string }> = [
  // 在此处添加公共数据源方法名，例如：
  { label: '获取部门列表', value: 'getDeptList' },
  // { label: '获取用户列表', value: 'getUserList' },
  // { label: '获取字典项', value: 'getDictItems' },
];

// ==================== Layout 层 ====================
export const layoutSchema = {
  span: {
    title: '占据栏数',
    type: 'number',
    enum: [
      { label: '8 栏 (33%)', value: 8 },
      { label: '12 栏 (50%)', value: 12 },
      { label: '16 栏 (67%)', value: 16 },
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

// ==================== 校验规则层 ====================
/**
 * 表单校验配置 schema。
 * 作为独立的折叠分组，嵌入到各组件的 setting 中。
 * 组件只需在 properties 中展开 validateSchema 即可获得校验配置能力。
 *
 * 提取到 DSL 时的映射关系：
 *   required + requiredMessage  →  rules: [{ required: true, message: '...' }]
 */
export const validateSchema = {
  validateGroup: {
    type: 'void',
    title: '校验规则',
    'x-component': 'CollapseItem',
    properties: {
      required: {
        title: '是否必填',
        type: 'boolean',
        default: false,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
      requiredMessage: {
        title: '必填提示信息',
        type: 'string',
        default: '此字段为必填项',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入必填时的提示信息',
        },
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
      $extDatasource: {
        title: '已扩展数据源',
        type: 'string',
        description: '从已注册的公共方法中选择，方法由 EXT_DATASOURCE_OPTIONS 维护',
        enum: EXT_DATASOURCE_OPTIONS,
        'x-decorator': 'FormItem',
        'x-component': 'Select',
        'x-component-props': {
          placeholder: '请选择已扩展的公共方法',
          allowClear: true,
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

