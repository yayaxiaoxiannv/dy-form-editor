import { describe, it, expect } from 'vitest';
import { transformTreeNodeToDSL } from '../schema2dsl';
import type { DesignNode } from '../schema2dsl';
import type { TInput } from '@dy-form/components';

describe('transformTreeNodeToDSL', () => {
  describe('基础功能测试', () => {
    it('应该处理空树', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result).toEqual([]);
    });

    it('应该处理单个 BusinessInput 节点', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessInput',
            props: {
              name: 'username',
              title: '用户名',
              span: 24,
              layout: 'vertical',
              disabled: false,
              hidden: false,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result).toHaveLength(1);
      expect(result[0]).toMatchObject({
        type: 'text',
        name: 'username',
        title: '用户名',
        span: 24,
        layout: 'vertical',
      });
    });

    it('应该处理多个同级节点', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessInput',
            props: {
              name: 'field1',
              title: '字段 1',
            },
          },
          {
            id: 'node2',
            componentName: 'BusinessSelect',
            props: {
              name: 'field2',
              title: '字段 2',
            },
          },
          {
            id: 'node3',
            componentName: 'BusinessRadio',
            props: {
              name: 'field3',
              title: '字段 3',
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result).toHaveLength(3);
      expect(result[0].type).toBe('text');
      expect(result[1].type).toBe('select');
      expect(result[2].type).toBe('radio');
    });
  });

  describe('文本类组件测试', () => {
    it('应该处理 BusinessInput 的所有属性', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessInput',
            props: {
              name: 'username',
              title: '用户名',
              span: 12,
              layout: 'horizontal',
              placeholder: '请输入用户名',
              allowClear: true,
              prefix: '¥',
              suffix: '元',
              disabled: false,
              hidden: false,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'text',
        name: 'username',
        title: '用户名',
        span: 12,
        layout: 'horizontal',
        placeholder: '请输入用户名',
        allowClear: true,
        prefix: '¥',
        suffix: '元',
      });
    });

    it('应该处理 BusinessTextArea', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessTextArea',
            props: {
              name: 'description',
              title: '描述',
              rows: 4,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'textArea',
        name: 'description',
        title: '描述',
        rows: 4,
      });
    });

    it('应该处理 BusinessNumberInput', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessNumberInput',
            props: {
              name: 'age',
              title: '年龄',
              min: 0,
              max: 100,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'number',
        name: 'age',
        title: '年龄',
        min: 0,
        max: 100,
      });
    });
  });

  describe('选项类组件测试', () => {
    it('应该处理 BusinessSelect', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessSelect',
            props: {
              name: 'city',
              title: '城市',
              mode: 'single',
              datasource: [
                { label: '北京', value: 'beijing' },
                { label: '上海', value: 'shanghai' },
              ],
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'select',
        name: 'city',
        title: '城市',
        mode: 'single',
        datasource: [
          { label: '北京', value: 'beijing' },
          { label: '上海', value: 'shanghai' },
        ],
      });
    });

    it('应该处理 BusinessRadio', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessRadio',
            props: {
              name: 'gender',
              title: '性别',
              mode: 'single',
              datasource: [
                { label: '男', value: 'male' },
                { label: '女', value: 'female' },
              ],
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'radio',
        name: 'gender',
        title: '性别',
        mode: 'single',
      });
    });

    it('应该处理 BusinessCheckbox', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessCheckbox',
            props: {
              name: 'hobbies',
              title: '爱好',
              useCheckAll: true,
              datasource: [
                { label: '读书', value: 'reading' },
                { label: '运动', value: 'sports' },
              ],
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'checkbox',
        name: 'hobbies',
        title: '爱好',
        useCheckAll: true,
      });
    });

    it('应该处理 BusinessCheckbox 的完整配置（包含新增字段）', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessCheckbox',
            props: {
              name: 'tags',
              title: '标签',
              span: 12,
              layout: 'horizontal',
              disabled: false,
              hidden: false,
              classNames: 'custom-class',
              $datasource: 'fetchTags',
              useCheckAll: true,
              datasource: [
                { label: '标签 A', value: 'a' },
                { label: '标签 B', value: 'b' },
              ],
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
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
      });
    });

    it('应该处理 BusinessTreeSelect', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessTreeSelect',
            props: {
              name: 'department',
              title: '部门',
              datasource: [
                {
                  label: '总部',
                  value: 'headquarters',
                  children: [
                    { label: '技术部', value: 'tech' },
                  ],
                },
              ],
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'treeSelect',
        name: 'department',
        title: '部门',
        datasource: [
          {
            label: '总部',
            value: 'headquarters',
            children: [
              { label: '技术部', value: 'tech' },
            ],
          },
        ],
      });
    });

    it('应该处理 BusinessTransfer', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessTransfer',
            props: {
              name: 'tags',
              title: '标签',
              columns: 2,
              datasource: [
                { value: 'tag1', label: '标签 1' },
                { value: 'tag2', label: '标签 2' },
              ],
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'transfer',
        name: 'tags',
        title: '标签',
        columns: 2,
      });
    });
  });

  describe('日期时间类组件测试', () => {
    it('应该处理 BusinessTime', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessTime',
            props: {
              name: 'time',
              title: '时间',
              format: 'HH:mm:ss',
              allowClear: true,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'time',
        name: 'time',
        title: '时间',
        format: 'HH:mm:ss',
      });
    });

    it('应该处理 BusinessDate', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessDate',
            props: {
              name: 'birthday',
              title: '生日',
              picker: 'date',
              format: 'YYYY-MM-DD',
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'date',
        name: 'birthday',
        title: '生日',
        picker: 'date',
        format: 'YYYY-MM-DD',
      });
    });

    it('应该处理 BusinessDateRange', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessDateRange',
            props: {
              name: 'dateRange',
              title: '日期范围',
              picker: 'month',
              format: 'YYYY-MM',
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'dateRange',
        name: 'dateRange',
        title: '日期范围',
        picker: 'month',
        format: 'YYYY-MM',
      });
    });
  });

  describe('文件上传测试', () => {
    it('应该处理 BusinessFileUpload', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessFileUpload',
            props: {
              name: 'attachment',
              title: '附件',
              multiple: true,
              accept: ['.pdf', '.doc', '.docx'],
              maxCount: 5,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'file',
        name: 'attachment',
        title: '附件',
        multiple: true,
        accept: ['.pdf', '.doc', '.docx'],
        maxCount: 5,
      });
    });
  });

  describe('表格组件测试', () => {
    it('应该处理 BusinessTable', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessTable',
            props: {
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
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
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
      });
    });
  });

  describe('开关和自定义组件测试', () => {
    it('应该处理 BusinessSwitch', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessSwitch',
            props: {
              name: 'enabled',
              title: '是否启用',
              value: true,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'switch',
        name: 'enabled',
        title: '是否启用',
        value: true,
      });
    });

    it('应该处理 BusinessCustom', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessCustom',
            props: {
              name: 'custom1',
              title: '自定义组件',
              component: 'MyComponent',
              datasource: [
                { label: '选项 1', value: 'opt1' },
              ],
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0]).toMatchObject({
        type: 'custom',
        name: 'custom1',
        title: '自定义组件',
        component: 'MyComponent',
      });
    });
  });

  describe('FormBlock 容器组件测试', () => {
    it('应该处理 FormBlock 及其子元素', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'FormBlock',
            props: {
              name: 'block1',
              title: '用户信息',
              span: 24,
              layout: 'vertical',
            },
            children: [
              {
                id: 'child1',
                componentName: 'BusinessInput',
                props: {
                  name: 'username',
                  title: '用户名',
                },
              },
              {
                id: 'child2',
                componentName: 'BusinessSelect',
                props: {
                  name: 'city',
                  title: '城市',
                },
              },
            ],
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result).toHaveLength(1);
      expect(result[0].type).toBe('formBlock');
      expect(result[0].name).toBe('block1');
      expect((result[0] as any).children).toHaveLength(2);
      expect((result[0] as any).children[0].type).toBe('text');
      expect((result[0] as any).children[1].type).toBe('select');
    });

    it('应该处理嵌套的 FormBlock', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'outer',
            componentName: 'FormBlock',
            props: {
              name: 'outerBlock',
              title: '外部区块',
            },
            children: [
              {
                id: 'inner',
                componentName: 'FormBlock',
                props: {
                  name: 'innerBlock',
                  title: '内部区块',
                },
                children: [
                  {
                    id: 'field1',
                    componentName: 'BusinessInput',
                    props: {
                      name: 'field1',
                      title: '字段 1',
                    },
                  },
                ],
              },
            ],
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0].type).toBe('formBlock');
      expect((result[0] as any).children).toHaveLength(1);
      expect((result[0] as any).children[0].type).toBe('formBlock');
      expect((result[0] as any).children[0].children).toHaveLength(1);
      expect((result[0] as any).children[0].children[0].type).toBe('text');
    });

    it('应该处理空 children 的 FormBlock', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'FormBlock',
            props: {
              name: 'emptyBlock',
              title: '空区块',
            },
            children: [],
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0].type).toBe('formBlock');
      expect((result[0] as any).children).toEqual([]);
    });
  });

  describe('通用属性测试', () => {
    it('应该处理 hidden 属性', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessInput',
            props: {
              name: 'hiddenField',
              title: '隐藏字段',
              hidden: true,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect((result[0] as TInput).hidden).toBe(true);
    });

    it('应该处理 disabled 属性', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessInput',
            props: {
              name: 'disabledField',
              title: '禁用字段',
              disabled: true,
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect((result[0] as TInput).disabled).toBe(true);
    });

    it('应该处理 classNames 属性（字符串格式）', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessInput',
            props: {
              name: 'styledField',
              title: '样式字段',
              classNames: 'custom-class-1 custom-class-2',
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0].classNames).toEqual(['custom-class-1', 'custom-class-2']);
    });

    it('应该处理 classNames 属性（数组格式）', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'BusinessInput',
            props: {
              name: 'styledField',
              title: '样式字段',
              classNames: ['custom-class-1', 'custom-class-2'],
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result[0].classNames).toEqual(['custom-class-1', 'custom-class-2']);
    });
  });

  describe('不支持的组件类型测试', () => {
    it('应该跳过不支持的组件类型', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'node1',
            componentName: 'UnknownComponent',
            props: {
              name: 'unknown',
              title: '未知组件',
            },
          },
          {
            id: 'node2',
            componentName: 'BusinessInput',
            props: {
              name: 'known',
              title: '已知组件',
            },
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result).toHaveLength(1);
      expect(result[0].type).toBe('text');
      expect(result[0].name).toBe('known');
    });
  });

  describe('复杂场景测试', () => {
    it('应该处理包含多种组件类型的复杂表单', () => {
      const tree: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'block1',
            componentName: 'FormBlock',
            props: {
              name: 'basicInfo',
              title: '基本信息',
            },
            children: [
              {
                id: 'field1',
                componentName: 'BusinessInput',
                props: {
                  name: 'username',
                  title: '用户名',
                  span: 12,
                },
              },
              {
                id: 'field2',
                componentName: 'BusinessSelect',
                props: {
                  name: 'city',
                  title: '城市',
                  span: 12,
                },
              },
            ],
          },
          {
            id: 'block2',
            componentName: 'FormBlock',
            props: {
              name: 'advancedInfo',
              title: '高级信息',
            },
            children: [
              {
                id: 'field3',
                componentName: 'BusinessDate',
                props: {
                  name: 'birthday',
                  title: '生日',
                },
              },
              {
                id: 'field4',
                componentName: 'BusinessFileUpload',
                props: {
                  name: 'avatar',
                  title: '头像',
                },
              },
            ],
          },
        ],
      };

      const result = transformTreeNodeToDSL(tree);

      expect(result).toHaveLength(2);
      expect(result[0].type).toBe('formBlock');
      expect(result[0].name).toBe('basicInfo');
      expect((result[0] as any).children).toHaveLength(2);
      expect((result[0] as any).children[0].type).toBe('text');
      expect((result[0] as any).children[1].type).toBe('select');

      expect(result[1].type).toBe('formBlock');
      expect(result[1].name).toBe('advancedInfo');
      expect((result[1] as any).children).toHaveLength(2);
      expect((result[1] as any).children[0].type).toBe('date');
      expect((result[1] as any).children[1].type).toBe('file');
    });
  });
});
