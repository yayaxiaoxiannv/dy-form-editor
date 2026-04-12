import { useState, useEffect } from 'react';
import { Button, Space, Modal, Input, message, Radio } from 'antd';
import { useDesigner } from '@designable/react';
import { transformToSchema, transformToTreeNode } from '@designable/formily-transformer';
import { PreviewWidget } from './PreviewWidget';
import { MobileOutlined, DesktopOutlined } from '@ant-design/icons';
import { transformSchemaToDSL } from '../transformer/schema2dsl';

const VIEWPORT_STORAGE_KEY = 'dy-form-viewport-mode';

export interface SchemaToolbarProps {
  viewportMode: 'desktop' | 'mobile';
  onViewportChange?: (mode: 'desktop' | 'mobile') => void;
}

export const SchemaToolbar = ({ viewportMode, onViewportChange }: SchemaToolbarProps) => {
  // 获取当前上下文中的设计器引擎实例
  const engine = useDesigner();

  const [importVisible, setImportVisible] = useState(false);
  const [exportVisible, setExportVisible] = useState(false);
  const [exportDSLVisible, setExportDSLVisible] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [schemaCode, setSchemaCode] = useState('');
  const [dslCode, setDSLCode] = useState('');
  const [previewSchema, setPreviewSchema] = useState<{ schema?: Record<string, unknown>, form?: Record<string, unknown> } | null>(null);

  // 持久化视口模式
  useEffect(() => {
    localStorage.setItem(VIEWPORT_STORAGE_KEY, viewportMode);
    onViewportChange?.(viewportMode);
  }, [viewportMode, onViewportChange]);

  // 核心公理 1：导出 (AST -> Schema)
  const handleExport = () => {
    // 提取当前画布的根节点树，转换为标准 Formily Schema
    const result = transformToSchema(engine.getCurrentTree());
    setSchemaCode(JSON.stringify(result, null, 2));
    setExportVisible(true);
  };

  // 核心公理 1.1：导出 DSL (AST -> Schema -> DSL)
  const handleExportDSL = () => {
      const formilySchema = transformToSchema(engine.getCurrentTree());
      const businessDSL = transformSchemaToDSL(formilySchema);
      setDSLCode(JSON.stringify(businessDSL, null, 2));
      setExportDSLVisible(true);
  };

  // 核心公理 2：复制 (AST -> Schema -> Clipboard)
  const handleCopy = async () => {
    const result = transformToSchema(engine.getCurrentTree());
    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      message.success('Schema 已复制到剪贴板');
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

  // 核心公理 4：预览 (AST -> Schema -> PreviewWidget)
  const handlePreview = () => {
    const result = transformToSchema(engine.getCurrentTree());
    setPreviewSchema(result);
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
        <Button onClick={handleExport}>
          查看 Schema
        </Button>
        <Button onClick={handleExportDSL}>
          查看业务 DSL
        </Button>
        <Button onClick={handleCopy}>
          复制代码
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

      {/* 导出查看弹窗 */}
      <Modal
        title="导出 Schema"
        open={exportVisible}
        onOk={() => setExportVisible(false)}
        onCancel={() => setExportVisible(false)}
        width={600}
      >
        <Input.TextArea
          value={schemaCode}
          readOnly
          rows={20}
          style={{ fontFamily: 'monospace', backgroundColor: '#f5f5f5' }}
        />
      </Modal>

      {/* 导出业务 DSL 查看弹窗 */}
      <Modal
        title="查看业务 DSL"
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
        onCancel={() => setPreviewVisible(false)}
        width={800}
        footer={null}
        destroyOnClose
      >
        <div style={{ padding: '20px', border: '1px solid #eee', minHeight: '400px' }}>
          {previewSchema !== null && previewSchema.schema && (
            <PreviewWidget 
              schema={previewSchema.schema as Record<string, unknown>} 
              form={previewSchema.form}
            />
          )}
        </div>
      </Modal>
    </>
  );
};
