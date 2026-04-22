import { useState, useEffect, useRef } from 'react';
import { Button, Space, Modal, Input, message, Radio, Tabs } from 'antd';
import { useDesigner } from '@designable/react';
import { transformToTreeNode } from '@designable/formily-transformer';
import { MobileOutlined, DesktopOutlined, CopyOutlined, ImportOutlined, EyeOutlined } from '@ant-design/icons';
import { transformTreeNodeToDSL } from '../transformer/schema2dsl';
import { transformDSLToSchema } from '../transformer/dsl2schema';
import { DynamicForm, MobileDynamicForm, FormDescriptions } from '@dy-form/components';
import 'antd/dist/antd.css';
import '@dy-form/components/src/styles/desktop.less';
import '@dy-form/components/src/styles/mobile.less';

const VIEWPORT_STORAGE_KEY = 'dy-form-viewport-mode';

export interface SchemaToolbarProps {
  viewportMode: 'desktop' | 'mobile';
  onViewportChange?: (mode: 'desktop' | 'mobile') => void;
}

export const SchemaToolbar = ({ viewportMode, onViewportChange }: SchemaToolbarProps) => {
  // 获取当前上下文中的设计器引擎实例
  const engine = useDesigner();

  const [importVisible, setImportVisible] = useState(false);
  const [exportDSLVisible, setExportDSLVisible] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [schemaCode, setSchemaCode] = useState('');
  const [dslCode, setDSLCode] = useState('');
  const [previewDSL, setPreviewDSL] = useState<Array<any> | null>(null);
  // 预览弹窗内的视口模式
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  // 预览模式：表单填写 / 只读描述
  const [previewType, setPreviewType] = useState<'form' | 'description'>('form');
  // 记录表单填写的数据，供 FormDescriptions 使用
  const formValuesRef = useRef<Record<string, any>>({});
  // 导入 DSL 的激活面板
  const [importActiveTab, setImportActiveTab] = useState<'schema' | 'dsl'>('schema');

  // 持久化视口模式
  useEffect(() => {
    localStorage.setItem(VIEWPORT_STORAGE_KEY, viewportMode);
    onViewportChange?.(viewportMode);
  }, [viewportMode, onViewportChange]);

  // 核心公理 2：导出 DSL (AST -> DSL)
  const handleExportDSL = () => {
    const businessDSL = transformTreeNodeToDSL(engine.getCurrentTree());
    setDSLCode(JSON.stringify(businessDSL, null, 2));
    setExportDSLVisible(true);
  };

  // 核心公理 2.1：复制 DSL (Copy DSL to Clipboard)
  const handleCopyDSL = async () => {
    try {
      await navigator.clipboard.writeText(dslCode);
      message.success('DSL 已复制到剪贴板');
    } catch {
      message.error('复制失败，请检查浏览器权限');
    }
  };

  // 核心公理 3：导入 Schema (JSON String -> Schema -> AST)
  const handleImportSchema = () => {
    try {
      const formilySchema = JSON.parse(schemaCode);
      // 将 Schema 逆向编译为 Designable 可识别的 TreeNode
      const tree = transformToTreeNode(formilySchema);
      // 全量覆盖当前引擎的 AST 树
      engine.setCurrentTree(tree);
      message.success('Schema 导入成功');
      setImportVisible(false);
      setSchemaCode('');
      setImportActiveTab('schema');
    } catch (error: any) {
      message.error(`Schema 格式非法：${error.message}`);
    }
  };

  // 核心公理 3.1：导入 DSL (DSL JSON -> Schema -> AST)
  const handleImportDSL = () => {
    try {
      const dslList = JSON.parse(dslCode);
      if (!Array.isArray(dslList)) {
        message.error('DSL 格式错误：必须是数组格式');
        return;
      }
      // DSL → Schema → TreeNode
      const formilySchema = transformDSLToSchema(dslList);

      // 创建完整的 Formily Schema，包含 Form 根节点
      const schemaObj: any = {
        type: 'object',
        properties: formilySchema
      };
      
      // 使用自定义选项，让 componentName 使用 x-component 的值
      const tree = transformToTreeNode({ schema: schemaObj }, {
        designableFieldName: 'Field',
        designableFormName: 'Form'
      });

      // 手动修复：将 componentName 设置为 x-component 的值，并转换 props 格式
      const fixComponentName = (node: any) => {
        if (node.props && node.props['x-component']) {
          node.componentName = node.props['x-component'];

          // 从 props 中提取业务组件需要的属性
          const {
            'x-component-props': componentProps,
            'x-decorator-props': decoratorProps,
            name,
            ...restProps
          } = node.props;

          // 合并属性：业务组件期望 span, layout 等直接在 props 中
          node.props = {
            ...componentProps,
            ...restProps,
            // 保留原始 name（从 componentProps 中获取，而不是从 schema key 生成的 name）
            name: componentProps?.name || name,
            // 从 x-decorator-props 中提取 span 和 layout
            span: decoratorProps?.span || componentProps?.span || 24,
            layout: decoratorProps?.layout || componentProps?.layout || 'vertical',
          };
        }
        if (node.children && node.children.length > 0) {
          node.children.forEach(fixComponentName);
        }
      };
      
      const children = tree.children || [];
      children.forEach(fixComponentName);

      // 调试日志：检查转换后的树结构
      console.log('[DSL Import] Fixed tree:');
      children.forEach((child: any) => {
        console.log('  Child:', child.componentName, child.props);
        if (child.children && child.children.length > 0) {
          child.children.forEach((grandchild: any) => {
            console.log('    Grandchild:', grandchild.componentName, grandchild.props);
          });
        }
      });

      // 确保树有正确的结构
      if (!tree || !children || children.length === 0) {
        message.warning('导入的 DSL 为空或不包含有效组件');
        return;
      }

      engine.setCurrentTree(tree);
      message.success('DSL 导入成功');
      setImportVisible(false);
      setDSLCode('');
      setImportActiveTab('schema');
    } catch (error: any) {
      console.error('[DSL Import] Error:', error);
      message.error(`DSL 格式非法：${error.message}`);
    }
  };

  // 核心公理 4：预览 (AST -> DSL -> DynamicForm)
  const handlePreview = () => {
    const dsl = transformTreeNodeToDSL(engine.getCurrentTree());
    setPreviewDSL(dsl);
    setPreviewType('form');
    formValuesRef.current = {};
    setPreviewVisible(true);
  };

  return (
    <>
      <Space>
        {/* 视口切换按钮组 */}
        <Radio.Group
          value={viewportMode}
          onChange={(e) => onViewportChange?.(e.target.value)}
          size="small"
        >
          <Radio.Button value="desktop">
            <DesktopOutlined /> PC 端
          </Radio.Button>
          <Radio.Button value="mobile">
            <MobileOutlined /> 移动端
          </Radio.Button>
        </Radio.Group>

        <Button onClick={() => {
          setSchemaCode('');
          setDSLCode('');
          setImportActiveTab('schema');
          setImportVisible(true);
        }}>
          <ImportOutlined /> 导入
        </Button>
        <Button onClick={handleExportDSL}>
          查看业务 DSL
        </Button>
        <Button type="primary" onClick={handlePreview}>
          渲染预览
        </Button>
      </Space>

      {/* 导入弹窗 */}
      <Modal
        title="导入表单配置"
        open={importVisible}
        onOk={() => {
          if (importActiveTab === 'schema') {
            handleImportSchema();
          } else {
            handleImportDSL();
          }
        }}
        onCancel={() => {
          setImportVisible(false);
          setSchemaCode('');
          setDSLCode('');
          setImportActiveTab('schema');
        }}
        destroyOnClose
      >
        <Tabs
          activeKey={importActiveTab}
          onChange={(key) => setImportActiveTab(key as 'schema' | 'dsl')}
          items={[
            {
              key: 'schema',
              label: 'Formily Schema',
              children: (
                <Input.TextArea
                  value={schemaCode}
                  onChange={(e) => setSchemaCode(e.target.value)}
                  rows={15}
                  placeholder="在此粘贴标准的 Formily JSON Schema"
                  style={{ fontFamily: 'monospace' }}
                />
              ),
            },
            {
              key: 'dsl',
              label: '业务 DSL',
              children: (
                <Input.TextArea
                  value={dslCode}
                  onChange={(e) => setDSLCode(e.target.value)}
                  rows={15}
                  placeholder="在此粘贴业务 DSL 数组（从'查看业务 DSL'导出）"
                  style={{ fontFamily: 'monospace' }}
                />
              ),
            },
          ]}
        />
      </Modal>

      {/* 导出业务 DSL 查看弹窗 */}
      <Modal
        title={
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            查看业务 DSL
            <CopyOutlined
              onClick={handleCopyDSL}
              style={{ cursor: 'pointer', fontSize: '14px', color: '#1890ff', marginTop: '2px' }}
              title="复制 DSL 代码"
            />
          </span>
        }
        open={exportDSLVisible}
        onOk={() => setExportDSLVisible(false)}
        onCancel={() => setExportDSLVisible(false)}
        width={600}
      >
        <Input.TextArea
          value={dslCode}
          readOnly
          rows={20}
          style={{ fontFamily: 'monospace', backgroundColor: '#f5f5f5' }}
        />
      </Modal>

      {/* 预览弹窗 */}
      <Modal
        title="表单运行预览"
        open={previewVisible}
        onCancel={() => {
          setPreviewVisible(false);
          setPreviewMode('desktop');
          setPreviewType('form');
          formValuesRef.current = {};
        }}
        width={1200}
        footer={null}
        destroyOnClose
      >
        <div style={{ 
          padding: '20px', 
          minHeight: '500px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* 预览控制栏 */}
          <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* 视口切换 */}
            <Radio.Group
              value={previewMode}
              onChange={(e) => setPreviewMode(e.target.value)}
              size="small"
            >
              <Radio.Button value="desktop">
                <DesktopOutlined /> PC 端
              </Radio.Button>
              <Radio.Button value="mobile">
                <MobileOutlined /> 移动端
              </Radio.Button>
            </Radio.Group>

            {/* 预览类型切换 */}
            <Radio.Group
              value={previewType}
              onChange={(e) => setPreviewType(e.target.value)}
              size="small"
            >
              <Radio.Button value="form">表单填写</Radio.Button>
              <Radio.Button value="description">
                <EyeOutlined /> 只读预览
              </Radio.Button>
            </Radio.Group>
          </div>

          {/* 只读预览模式 */}
          {previewType === 'description' && previewDSL && (
            <div style={{
              width: '100%',
              margin: '0 auto',
              padding: previewMode === 'mobile' ? '16px' : 0,
              backgroundColor: previewMode === 'mobile' ? '#f5f5f5' : undefined,
              borderRadius: previewMode === 'mobile' ? '8px' : undefined,
              maxWidth: previewMode === 'mobile' ? '448px' : undefined,
            }}>
              <FormDescriptions
                schema={previewDSL}
                values={formValuesRef.current}
                column={previewMode === 'mobile' ? 1 : 3}
                bordered
              />
            </div>
          )}

          {/* 表单填写模式 - PC 端 */}
          {previewType === 'form' && previewMode === 'desktop' && previewDSL && (
            <div style={{
              width: '100%',
              maxWidth: '100%',
              margin: '0 auto'
            }}>
              <DynamicForm
                schema={previewDSL}
                onChange={(data) => {
                  console.log('[Preview] 表单变更:', data);
                  formValuesRef.current = data;
                }}
              />
            </div>
          )}

          {/* 表单填写模式 - 移动端 */}
          {previewType === 'form' && previewMode === 'mobile' && previewDSL && (
            <div style={{
              width: '100%',
              maxWidth: '448px',
              margin: '0 auto',
              backgroundColor: '#f5f5f5',
              padding: '16px',
              borderRadius: '8px'
            }}>
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid #e8e8e8',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                overflow: 'hidden'
              }}>
                <MobileDynamicForm
                  schema={previewDSL}
                  onChange={(data) => {
                    console.log('[Mobile Preview] 表单变更:', data);
                    formValuesRef.current = data;
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
};
