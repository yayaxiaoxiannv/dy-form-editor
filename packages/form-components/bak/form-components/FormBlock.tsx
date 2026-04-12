// components/container/FormBlock.tsx
import type { TFormBlock } from '@/form-type'

export const DFormBlock = ({ schema, renderNode }: any) => {
    const typedSchema = schema as TFormBlock;

    return (
        <div className="form-block mb-spacing-section">
            {/* 区块标题 (如果有的话才渲染) */}
            {typedSchema.title && (
                <div className="flex items-center gap-2">
                    <div className="w-1 h-6 bg-primary rounded-full"></div>
                    <h2 className="text-title font-semibold text-text-title tracking-tight">
                        {typedSchema.title}
                    </h2>
                </div>
            )}

            {/* 区块内容区：遍历 children
                调用从引擎传过来的 renderNode 继续递归渲染里面的 text, select 等元素
            */}
            <div>
                {typedSchema.children?.map((child) => renderNode(child))}
            </div>
        </div>
    );
};