import { describe, it, expect } from 'vitest';
import { transformDSLToSchema } from '../dsl2schema';
import { transformTreeNodeToDSL } from '../schema2dsl';
import type { DesignNode } from '../schema2dsl';
import type { TFormBlock, TInput, TSelect, TDate, TFileUpload } from '@dy-form/components';

/**
 * 集成测试：验证 DSL ↔ Schema ↔ DSL 的循环转换
 * 
 * 注意：由于 transformToTreeNode 来自外部库，我们无法直接测试
 * 这里主要测试 DSL → Schema → (模拟 TreeNode) → DSL 的部分流程
 */
describe('Transformer Integration Tests', () => {
  describe('DSL → Schema → DSL 循环测试', () => {
    it('应该保持简单文本框的转换一致性', () => {
      const originalDSL: TInput[] = [
        {
          type: 'text',
          name: 'username',
          title: '用户名',
          span: 24,
          layout: 'vertical',
          disabled: false,
          hidden: false,
          placeholder: '请输入用户名',
        },
      ];

      // DSL → Schema
      transformDSLToSchema(originalDSL);

      // 模拟 TreeNode 结构（基于 schema 转换后的预期结构）
      const mockTreeNode: DesignNode = {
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
              placeholder: '请输入用户名',
            },
          },
        ],
      };

      // TreeNode → DSL
      const resultDSL = transformTreeNodeToDSL(mockTreeNode);

      expect(resultDSL).toHaveLength(1);
      expect(resultDSL[0]).toMatchObject({
        type: 'text',
        name: 'username',
        title: '用户名',
        span: 24,
        layout: 'vertical',
      });
    });

    it('应该保持选择器组件的转换一致性', () => {
      const originalDSL: TSelect[] = [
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

      transformDSLToSchema(originalDSL);

      const mockTreeNode: DesignNode = {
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

      const resultDSL = transformTreeNodeToDSL(mockTreeNode);

      expect(resultDSL[0]).toMatchObject({
        type: 'select',
        name: 'city',
        mode: 'single',
      });
      expect((resultDSL[0] as TSelect).datasource).toHaveLength(2);
    });
  });

  describe('FormBlock 嵌套转换测试', () => {
    it('应该正确处理 FormBlock 及其子元素的转换', () => {
      const originalDSL: TFormBlock[] = [
        {
          type: 'formBlock',
          name: 'userInfo',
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

      const schema = transformDSLToSchema(originalDSL);

      // 验证 Schema 结构
      expect(schema).toHaveProperty('field_0_userInfo');
      expect(schema['field_0_userInfo'].properties).toBeDefined();
      expect(schema['field_0_userInfo'].properties).toHaveProperty('field_0_username');
      expect(schema['field_0_userInfo'].properties).toHaveProperty('field_1_city');

      // 模拟 TreeNode 结构
      const mockTreeNode: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'block1',
            componentName: 'FormBlock',
            props: {
              name: 'userInfo',
              title: '用户信息',
            },
            children: [
              {
                id: 'field1',
                componentName: 'BusinessInput',
                props: {
                  name: 'username',
                  title: '用户名',
                },
              },
              {
                id: 'field2',
                componentName: 'BusinessSelect',
                props: {
                  name: 'city',
                  title: '城市',
                  mode: 'single',
                },
              },
            ],
          },
        ],
      };

      const resultDSL = transformTreeNodeToDSL(mockTreeNode);

      expect(resultDSL).toHaveLength(1);
      expect(resultDSL[0].type).toBe('formBlock');
      expect((resultDSL[0] as TFormBlock).children).toHaveLength(2);
      expect((resultDSL[0] as TFormBlock).children[0].type).toBe('text');
      expect((resultDSL[0] as TFormBlock).children[1].type).toBe('select');
    });

    it('应该正确处理嵌套 FormBlock', () => {
      const originalDSL: any = [
        {
          type: 'formBlock',
          name: 'outer',
          title: '外部区块',
          children: [
            {
              type: 'formBlock',
              name: 'inner',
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

      const schema = transformDSLToSchema(originalDSL);

      // 验证 Schema 的嵌套结构
      const outerBlock = schema['field_0_outer'];
      expect(outerBlock.properties).toHaveProperty('field_0_inner');
      const innerBlock = outerBlock.properties!['field_0_inner'];
      expect(innerBlock.properties).toHaveProperty('field_0_field1');

      // 模拟 TreeNode 结构
      const mockTreeNode: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'outer',
            componentName: 'FormBlock',
            props: {
              name: 'outer',
              title: '外部区块',
            },
            children: [
              {
                id: 'inner',
                componentName: 'FormBlock',
                props: {
                  name: 'inner',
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

      const resultDSL = transformTreeNodeToDSL(mockTreeNode);

      expect(resultDSL[0].type).toBe('formBlock');
      expect((resultDSL[0] as TFormBlock).children).toHaveLength(1);
      const nestedBlock = (resultDSL[0] as TFormBlock).children?.[0];
      expect(nestedBlock?.type).toBe('formBlock');
      expect((nestedBlock as any).children).toHaveLength(1);
    });
  });

  describe('复杂表单场景测试', () => {
    it('应该处理包含所有组件类型的复杂表单', () => {
      const mockTreeNode: DesignNode = {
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
                props: { name: 'username', title: '用户名' },
              },
              {
                id: 'field2',
                componentName: 'BusinessNumberInput',
                props: { name: 'age', title: '年龄', min: 0, max: 100 },
              },
              {
                id: 'field3',
                componentName: 'BusinessSelect',
                props: {
                  name: 'city',
                  title: '城市',
                  mode: 'single',
                  datasource: [{ label: '北京', value: 'beijing' }],
                },
              },
            ],
          },
          {
            id: 'block2',
            componentName: 'FormBlock',
            props: {
              name: 'preferences',
              title: '偏好设置',
            },
            children: [
              {
                id: 'field4',
                componentName: 'BusinessRadio',
                props: {
                  name: 'gender',
                  title: '性别',
                  datasource: [
                    { label: '男', value: 'male' },
                    { label: '女', value: 'female' },
                  ],
                },
              },
              {
                id: 'field5',
                componentName: 'BusinessCheckbox',
                props: {
                  name: 'hobbies',
                  title: '爱好',
                  useCheckAll: true,
                },
              },
              {
                id: 'field6',
                componentName: 'BusinessDate',
                props: {
                  name: 'birthday',
                  title: '生日',
                  picker: 'date',
                  format: 'YYYY-MM-DD',
                },
              },
              {
                id: 'field7',
                componentName: 'BusinessFileUpload',
                props: {
                  name: 'avatar',
                  title: '头像',
                  multiple: true,
                },
              },
            ],
          },
        ],
      };

      const resultDSL = transformTreeNodeToDSL(mockTreeNode);

      // 验证结构
      expect(resultDSL).toHaveLength(2);
      expect(resultDSL[0].type).toBe('formBlock');
      expect(resultDSL[1].type).toBe('formBlock');
      expect((resultDSL[0] as TFormBlock).children).toHaveLength(3);
      expect((resultDSL[1] as TFormBlock).children).toHaveLength(4);

      // 验证组件类型
      const basicInfoChildren = (resultDSL[0] as TFormBlock).children;
      expect(basicInfoChildren?.[0].type).toBe('text');
      expect(basicInfoChildren?.[1].type).toBe('number');
      expect(basicInfoChildren?.[2].type).toBe('select');

      const preferencesChildren = (resultDSL[1] as TFormBlock).children;
      expect(preferencesChildren?.[0].type).toBe('radio');
      expect(preferencesChildren?.[1].type).toBe('checkbox');
      expect(preferencesChildren?.[2].type).toBe('date');
      expect(preferencesChildren?.[3].type).toBe('file');
    });
  });

  describe('边界情况测试', () => {
    it('应该处理空 FormBlock', () => {
      const mockTreeNode: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'block1',
            componentName: 'FormBlock',
            props: {
              name: 'emptyBlock',
              title: '空区块',
            },
            children: [],
          },
        ],
      };

      const resultDSL = transformTreeNodeToDSL(mockTreeNode);

      expect(resultDSL).toHaveLength(1);
      expect(resultDSL[0].type).toBe('formBlock');
      expect((resultDSL[0] as TFormBlock).children).toEqual([]);
    });

    it('应该处理只有 FormBlock 没有子元素的表单', () => {
      const mockTreeNode: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [],
      };

      const resultDSL = transformTreeNodeToDSL(mockTreeNode);

      expect(resultDSL).toEqual([]);
    });

    it('应该处理混合了不支持组件类型的树', () => {
      const mockTreeNode: DesignNode = {
        id: 'root',
        componentName: 'Form',
        children: [
          {
            id: 'field1',
            componentName: 'BusinessInput',
            props: { name: 'valid', title: '有效字段' },
          },
          {
            id: 'field2',
            componentName: 'UnknownComponent',
            props: { name: 'invalid', title: '无效字段' },
          },
          {
            id: 'field3',
            componentName: 'BusinessSelect',
            props: { name: 'valid2', title: '有效字段 2' },
          },
        ],
      };

      const resultDSL = transformTreeNodeToDSL(mockTreeNode);

      // 应该跳过不支持的组件
      expect(resultDSL).toHaveLength(2);
      expect(resultDSL[0].name).toBe('valid');
      expect(resultDSL[1].name).toBe('valid2');
    });
  });

  describe('Schema 转换验证', () => {
    it('应该为不同类型的组件生成正确的 Schema 结构', () => {
      const dsl: Array<TInput | TSelect | TFormBlock | TDate | TFileUpload> = [
        {
          type: 'text',
          name: 'field1',
          title: '文本字段',
        },
        {
          type: 'select',
          name: 'field2',
          title: '选择字段',
        },
        {
          type: 'formBlock',
          name: 'block1',
          title: '区块',
          children: [
            {
              type: 'date',
              name: 'field3',
              title: '日期字段',
            },
          ],
        },
        {
          type: 'file',
          name: 'field4',
          title: '文件字段',
        },
      ];

      const schema = transformDSLToSchema(dsl);

      // 验证普通字段有 decorator
      expect(schema['field_0_field1']['x-decorator']).toBe('FormItem');
      expect(schema['field_1_field2']['x-decorator']).toBe('FormItem');
      expect(schema['field_3_field4']['x-decorator']).toBe('FormItem');

      // 验证 FormBlock 没有 decorator
      expect(schema['field_2_block1']['x-decorator']).toBeUndefined();

      // 验证 FormBlock 的 properties
      expect(schema['field_2_block1'].properties).toHaveProperty('field_0_field3');
    });
  });
});
