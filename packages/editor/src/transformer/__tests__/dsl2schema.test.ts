import { describe, it, expect } from 'vitest';
import { transformDSLToSchema } from '../dsl2schema';
import type {
  TInput,
  TNumberInput,
  TSelect,
  TTextArea,
  TTime,
  TDate,
  TDateRange,
  TFileUpload,
  TTable,
  TRadio,
  TCheckbox,
  TTreeSelect,
  TSwitch,
  TTransfer,
  TCustomComponent,
  TFormBlock,
} from '@dy-form/components';

describe('transformDSLToSchema', () => {
  describe('基础功能测试', () => {
    it('应该处理空数组', () => {
      const result = transformDSLToSchema([]);
      expect(result).toEqual({});
    });

    it('应该处理单个文本输入框', () => {
      const dsl: TInput[] = [
        {
          type: 'text',
          name: 'username',
          title: '用户名',
          span: 24,
          layout: 'vertical',
          disabled: false,
          hidden: false,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result).toHaveProperty('field_0_username');
      expect(result['field_0_username']).toMatchObject({
        type: 'object',
        title: '用户名',
        'x-decorator': 'FormItem',
        'x-component': 'BusinessInput',
        'x-decorator-props': {
          span: 24,
          layout: 'vertical',
        },
        'x-component-props': {
          name: 'username',
          title: '用户名',
          disabled: false,
        },
      });
    });

    it('应该为 FormBlock 不生成 decorator', () => {
      const dsl: TFormBlock[] = [
        {
          type: 'formBlock',
          name: 'block1',
          title: '区块 1',
          children: [],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_block1']).toMatchObject({
        type: 'object',
        title: '区块 1',
        'x-component': 'FormBlock',
        'x-component-props': {
          name: 'block1',
          title: '区块 1',
        },
      });
      // FormBlock 的 x-decorator 应该是 undefined
      expect(result['field_0_block1']['x-decorator']).toBeUndefined();
      expect(result['field_0_block1']['x-decorator-props']).toBeUndefined();
    });
  });

  describe('文本类组件测试', () => {
    it('应该处理单行文本框的所有属性', () => {
      const dsl: TInput[] = [
        {
          type: 'text',
          name: 'username',
          title: '用户名',
          span: 12,
          layout: 'horizontal',
          disabled: false,
          hidden: false,
          placeholder: '请输入用户名',
          allowClear: true,
          prefix: '¥',
          suffix: '元',
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_username']['x-component-props']).toMatchObject({
        name: 'username',
        title: '用户名',
        placeholder: '请输入用户名',
        allowClear: true,
        prefix: '¥',
        suffix: '元',
      });
    });

    it('应该处理多行文本框', () => {
      const dsl: TTextArea[] = [
        {
          type: 'textArea',
          name: 'description',
          title: '描述',
          span: 24,
          layout: 'vertical',
          rows: 4,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_description']['x-component']).toBe('BusinessTextArea');
      expect(result['field_0_description']['x-component-props']?.rows).toBe(4);
    });

    it('应该处理数字输入框', () => {
      const dsl: TNumberInput[] = [
        {
          type: 'number',
          name: 'age',
          title: '年龄',
          min: 0,
          max: 100,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_age']['x-component']).toBe('BusinessNumberInput');
      expect(result['field_0_age']['x-component-props']).toMatchObject({
        min: 0,
        max: 100,
      });
    });
  });

  describe('选项类组件测试', () => {
    it('应该处理选择器组件', () => {
      const dsl: TSelect[] = [
        {
          type: 'select',
          name: 'city',
          title: '城市',
          mode: 'single',
          datasource: [
            { label: '北京', value: 'beijing' },
            { label: '上海', value: 'shanghai' },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_city']['x-component']).toBe('BusinessSelect');
      expect(result['field_0_city']['x-component-props']).toMatchObject({
        mode: 'single',
        datasource: [
          { label: '北京', value: 'beijing' },
          { label: '上海', value: 'shanghai' },
        ],
      });
    });

    it('应该处理单选框组', () => {
      const dsl: TRadio[] = [
        {
          type: 'radio',
          name: 'gender',
          title: '性别',
          mode: 'single',
          datasource: [
            { label: '男', value: 'male' },
            { label: '女', value: 'female' },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_gender']['x-component']).toBe('BusinessRadio');
      expect(result['field_0_gender']['x-component-props']?.datasource).toHaveLength(2);
    });

    it('应该处理复选框组', () => {
      const dsl: TCheckbox[] = [
        {
          type: 'checkbox',
          name: 'hobbies',
          title: '爱好',
          useCheckAll: true,
          datasource: [
            { label: '读书', value: 'reading' },
            { label: '运动', value: 'sports' },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_hobbies']['x-component']).toBe('BusinessCheckbox');
      expect(result['field_0_hobbies']['x-component-props']?.useCheckAll).toBe(true);
      expect(result['field_0_hobbies']['x-component-props']?.datasource).toHaveLength(2);
    });

    it('应该处理复选框的完整配置（包含新增字段）', () => {
      const dsl: TCheckbox[] = [
        {
          type: 'checkbox',
          name: 'tags',
          title: '标签',
          span: 12,
          layout: 'horizontal',
          disabled: false,
          hidden: false,
          classNames: ['custom-class'],
          $datasource: 'fetchTags',
          useCheckAll: true,
          datasource: [
            { label: '标签 A', value: 'a' },
            { label: '标签 B', value: 'b' },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      const schema = result['field_0_tags'];
      expect(schema['x-component']).toBe('BusinessCheckbox');
      expect(schema['x-decorator-props']).toMatchObject({
        span: 12,
        layout: 'horizontal',
        classNames: 'custom-class',
      });
      expect(schema['x-component-props']).toMatchObject({
        name: 'tags',
        title: '标签',
        disabled: false,
        $datasource: 'fetchTags',
        useCheckAll: true,
        datasource: [
          { label: '标签 A', value: 'a' },
          { label: '标签 B', value: 'b' },
        ],
      });
    });

    it('应该处理树选择器', () => {
      const dsl: TTreeSelect[] = [
        {
          type: 'treeSelect',
          name: 'department',
          title: '部门',
          datasource: [
            {
              label: '总部',
              value: 'headquarters',
              children: [
                { label: '技术部', value: 'tech' },
                { label: '市场部', value: 'marketing' },
              ],
            },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_department']['x-component']).toBe('BusinessTreeSelect');
      expect(result['field_0_department']['x-component-props']?.datasource).toHaveLength(1);
    });

    it('应该处理穿梭框', () => {
      const dsl: TTransfer[] = [
        {
          type: 'transfer',
          name: 'tags',
          title: '标签',
          datasource: [
            { value: 'tag1', label: '标签 1' },
            { value: 'tag2', label: '标签 2' },
          ],
          columns: 2,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_tags']['x-component']).toBe('BusinessTransfer');
      expect(result['field_0_tags']['x-component-props']?.columns).toBe(2);
    });
  });

  describe('日期时间类组件测试', () => {
    it('应该处理时间选择器', () => {
      const dsl: TTime[] = [
        {
          type: 'time',
          name: 'time',
          title: '时间',
          format: 'HH:mm:ss',
          allowClear: true,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_time']['x-component']).toBe('BusinessTime');
      expect(result['field_0_time']['x-component-props']).toMatchObject({
        format: 'HH:mm:ss',
        allowClear: true,
      });
    });

    it('应该处理日期选择器', () => {
      const dsl: TDate[] = [
        {
          type: 'date',
          name: 'birthday',
          title: '生日',
          picker: 'date',
          format: 'YYYY-MM-DD',
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_birthday']['x-component']).toBe('BusinessDate');
      expect(result['field_0_birthday']['x-component-props']).toMatchObject({
        picker: 'date',
        format: 'YYYY-MM-DD',
      });
    });

    it('应该处理日期范围选择器', () => {
      const dsl: TDateRange[] = [
        {
          type: 'dateRange',
          name: 'dateRange',
          title: '日期范围',
          picker: 'month',
          format: 'YYYY-MM',
          start: 'startDate',
          end: 'endDate',
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_dateRange']['x-component']).toBe('BusinessDateRange');
      expect(result['field_0_dateRange']['x-component-props']).toMatchObject({
        picker: 'month',
        format: 'YYYY-MM',
      });
    });
  });

  describe('文件上传测试', () => {
    it('应该处理文件上传组件', () => {
      const dsl: TFileUpload[] = [
        {
          type: 'file',
          name: 'attachment',
          title: '附件',
          multiple: true,
          accept: ['.pdf', '.doc', '.docx'],
          maxCount: 5,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_attachment']['x-component']).toBe('BusinessFileUpload');
      expect(result['field_0_attachment']['x-component-props']).toMatchObject({
        multiple: true,
        accept: ['.pdf', '.doc', '.docx'],
        maxCount: 5,
      });
    });
  });

  describe('表格组件测试', () => {
    it('应该处理表格组件', () => {
      const dsl: TTable[] = [
        {
          type: 'table',
          name: 'table1',
          title: '数据表格',
          bordered: true,
          canInsert: true,
          columns: [
            {
              type: 'text',
              name: 'col1',
              title: '列 1',
              width: 100,
            },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_table1']['x-component']).toBe('BusinessTable');
      expect(result['field_0_table1']['x-component-props']).toMatchObject({
        bordered: true,
        canInsert: true,
        columns: [
          {
            type: 'text',
            name: 'col1',
            title: '列 1',
            width: 100,
          },
        ],
      });
    });
  });

  describe('开关和自定义组件测试', () => {
    it('应该处理开关组件', () => {
      const dsl: TSwitch[] = [
        {
          type: 'switch',
          name: 'enabled',
          title: '是否启用',
          value: true,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_enabled']['x-component']).toBe('BusinessSwitch');
      expect(result['field_0_enabled']['x-component-props']?.value).toBe(true);
    });

    it('应该处理自定义组件', () => {
      const dsl: TCustomComponent[] = [
        {
          type: 'custom',
          name: 'custom1',
          title: '自定义组件',
          component: 'MyComponent',
          datasource: [
            { label: '选项 1', value: 'opt1' },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_custom1']['x-component']).toBe('BusinessCustom');
      expect(result['field_0_custom1']['x-component-props']).toMatchObject({
        component: 'MyComponent',
        datasource: [{ label: '选项 1', value: 'opt1' }],
      });
    });
  });

  describe('FormBlock 容器组件测试', () => {
    it('应该处理 FormBlock 及其子元素', () => {
      const dsl: TFormBlock[] = [
        {
          type: 'formBlock',
          name: 'block1',
          title: '用户信息',
          children: [
            {
              type: 'text',
              name: 'username',
              title: '用户名',
            },
            {
              type: 'select',
              name: 'city',
              title: '城市',
              mode: 'single',
            },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_block1']['x-component']).toBe('FormBlock');
      expect(result['field_0_block1'].properties).toBeDefined();
      expect(result['field_0_block1'].properties).toHaveProperty('field_0_username');
      expect(result['field_0_block1'].properties).toHaveProperty('field_1_city');
    });

    it('应该处理嵌套的 FormBlock', () => {
      const dsl: any = [
        {
          type: 'formBlock',
          name: 'outerBlock',
          title: '外部区块',
          children: [
            {
              type: 'formBlock',
              name: 'innerBlock',
              title: '内部区块',
              children: [
                {
                  type: 'text',
                  name: 'field1',
                  title: '字段 1',
                },
              ],
            },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      const outerBlock = result['field_0_outerBlock'];
      expect(outerBlock?.properties).toHaveProperty('field_0_innerBlock');

      const innerBlock = outerBlock?.properties?.['field_0_innerBlock'];
      expect(innerBlock?.properties).toHaveProperty('field_0_field1');
    });

    it('应该处理空 children 的 FormBlock', () => {
      const dsl: TFormBlock[] = [
        {
          type: 'formBlock',
          name: 'emptyBlock',
          title: '空区块',
          children: [],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_emptyBlock']['x-component']).toBe('FormBlock');
      expect(result['field_0_emptyBlock'].properties).toBeUndefined();
    });
  });

  describe('通用属性测试', () => {
    it('应该处理 hidden 属性', () => {
      const dsl: TInput[] = [
        {
          type: 'text',
          name: 'hiddenField',
          title: '隐藏字段',
          hidden: true,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_hiddenField']['x-visible']).toBe(false);
    });

    it('应该处理 classNames 属性', () => {
      const dsl: TInput[] = [
        {
          type: 'text',
          name: 'styledField',
          title: '样式字段',
          classNames: ['custom-class-1', 'custom-class-2'],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_styledField']['x-decorator-props']?.classNames).toBe(
        'custom-class-1 custom-class-2'
      );
    });

    it('应该处理校验规则', () => {
      const dsl: TInput[] = [
        {
          type: 'text',
          name: 'requiredField',
          title: '必填字段',
          rules: [
            { required: true, message: '这是必填项' },
            { pattern: '^[0-9]+$', message: '必须是数字' },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_requiredField']['x-rules']).toBeDefined();
      expect(result['field_0_requiredField']['x-rules']?.length).toBe(2);
      expect(result['field_0_requiredField']['x-rules']?.[0]).toMatchObject({
        required: true,
        message: '这是必填项',
      });
    });

    it('应该处理 disabled 属性', () => {
      const dsl: TInput[] = [
        {
          type: 'text',
          name: 'disabledField',
          title: '禁用字段',
          disabled: true,
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_disabledField']['x-component-props']?.disabled).toBe(true);
    });
  });

  describe('事件属性测试', () => {
    it('应该处理 $change 事件', () => {
      const dsl: TInput[] = [
        {
          type: 'text',
          name: 'changeField',
          title: '变更事件',
          $change: 'onNameChange',
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_changeField']['x-component-props']?.$change).toBe('onNameChange');
    });

    it('应该处理 $valid 事件', () => {
      const dsl: TInput[] = [
        {
          type: 'text',
          name: 'validField',
          title: '校验事件',
          $valid: 'onNameValid',
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_validField']['x-component-props']?.$valid).toBe('onNameValid');
    });

    it('应该处理 $datasource 动态数据源', () => {
      const dsl: TSelect[] = [
        {
          type: 'select',
          name: 'dynamicSelect',
          title: '动态选择',
          $datasource: 'fetchCityOptions',
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(result['field_0_dynamicSelect']['x-component-props']?.$datasource).toBe('fetchCityOptions');
    });
  });

  describe('多组件混合测试', () => {
    it('应该处理包含所有类型组件的 DSL', () => {
      const dsl: Array<TInput | TSelect | TFormBlock> = [
        {
          type: 'text',
          name: 'field1',
          title: '文本字段',
        },
        {
          type: 'select',
          name: 'field2',
          title: '选择字段',
          mode: 'single',
        },
        {
          type: 'formBlock',
          name: 'block1',
          title: '区块',
          children: [
            {
              type: 'text',
              name: 'nestedField',
              title: '嵌套字段',
            },
          ],
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(Object.keys(result)).toHaveLength(3);
      expect(result).toHaveProperty('field_0_field1');
      expect(result).toHaveProperty('field_1_field2');
      expect(result).toHaveProperty('field_2_block1');
      expect(result['field_2_block1']?.properties).toHaveProperty('field_0_nestedField');
    });
  });

  describe('不支持的组件类型测试', () => {
    it('应该跳过不支持的组件类型', () => {
      const dsl: any[] = [
        {
          type: 'unknown',
          name: 'unknownField',
          title: '未知字段',
        },
      ];

      const result = transformDSLToSchema(dsl);

      expect(Object.keys(result)).toHaveLength(0);
    });
  });
});
