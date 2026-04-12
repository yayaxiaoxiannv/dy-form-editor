import { useState, useEffect } from 'react';
import { Button, Space, Modal, Input, message, Radio } from 'antd';
import { useDesigner } from '@designable/react';
import { transformToTreeNode } from '@designable/formily-transformer';
import { MobileOutlined, DesktopOutlined, CopyOutlined } from '@ant-design/icons';
import { transformTreeNodeToDSL } from '../transformer/schema2dsl';
import { DynamicForm, MobileDynamicForm } from '@dy-form/components';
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

  // 核心公理 3：导入 (JSON String -> Schema -> AST)
  const handleImport = () => {
    try {
      const formilySchema = JSON.parse(schemaCode);
      // 将 Schema 逆向编译为 Designable 可识别的 TreeNode
      const tree = transformToTreeNode(formilySchema);
      // 全量覆盖当前引擎的 AST 树
      engine.setCurrentTree(tree);
      message.success('导入成功');
      setImportVisible(false);
      setSchemaCode('');
    } catch {
      message.error('JSON 格式非法，解析失败');
    }
  };

  // 核心公理 4：预览 (AST -> DSL -> DynamicForm)
  const handlePreview = () => {
    const dsl = transformTreeNodeToDSL(engine.getCurrentTree());
    setPreviewDSL(dsl);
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
          setImportVisible(true);
        }}>
          导入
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
        title="导入 Schema"
        open={importVisible}
        onOk={handleImport}
        onCancel={() => setImportVisible(false)}
        destroyOnClose
      >
        <Input.TextArea
          value={schemaCode}
          onChange={(e) => setSchemaCode(e.target.value)}
          rows={15}
          placeholder="在此粘贴标准的 Formily JSON Schema"
          style={{ fontFamily: 'monospace' }}
        />
      </Modal>

      {/* 导出业务 DSL 查看弹窗 */}
      <Modal
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>查看业务 DSL</span>
            <CopyOutlined
              onClick={handleCopyDSL}
              style={{ cursor: 'pointer', fontSize: '16px', color: '#1890ff' }}
              title="复制 DSL 代码"
            />
          </div>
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
          {/* 视口切换按钮组 */}
          <div style={{ marginBottom: 16, textAlign: 'right' }}>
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
          </div>

          {/* PC 端预览 */}
          {previewMode === 'desktop' && previewDSL && (
            <div style={{
              width: '100%',
              maxWidth: '100%',
              margin: '0 auto'
            }}>
              <DynamicForm
                schema={previewDSL}
                onSubmit={(data) => {
                  console.log('[Preview] 表单提交:', data);
                  message.success('表单提交成功！');
                }}
              />
            </div>
          )}

          {/* 移动端预览 */}
          {previewMode === 'mobile' && previewDSL && (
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
                  onSubmit={(data) => {
                    console.log('[Mobile Preview] 表单提交:', data);
                    message.success('表单提交成功！');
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
