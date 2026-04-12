/**
 * FormBlock 容器组件
 * 用于渲染表单分组/区块
 */

import type { TFormBlock } from '../../form-type';

interface DFormBlockProps {
  schema: TFormBlock;
  renderNode: (node: any) => React.ReactNode;
}

export const DFormBlock = ({ schema, renderNode }: DFormBlockProps) => {
  return (
    <div className="form-block">
      {/* 区块标题 */}
      {schema.title && (
        <div className="form-block-title">{schema.title}</div>
      )}

      {/* 区块内容：递归渲染 children */}
      <div>
        {schema.children?.map((child) => renderNode(child))}
      </div>
    </div>
  );
};
