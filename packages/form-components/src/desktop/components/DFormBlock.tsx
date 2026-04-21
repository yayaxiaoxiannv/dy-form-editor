/**
 * FormBlock 容器组件
 * 用于渲染表单分组/区块
 */

import {Col, Divider, Row} from 'antd';
import type {TFormBlock} from '../../form-type';
import * as React from "react";

interface DFormBlockProps {
    schema: TFormBlock;
    renderNode: (node: any) => React.ReactNode;
}

export const DFormBlock = ({schema, renderNode}: DFormBlockProps) => {
    return (
        <Col span={24}>
            <div className="form-block">
                {/* 区块标题 */}
                {schema.title && (
                    <Divider orientation="left" style={{fontWeight: 'bold'}}>{schema.title}</Divider>
                )}

                {/* 区块内容：递归渲染 children，用 Row 包裹使 Col 栅格生效 */}
                <Row gutter={[10, 12]}>
                    {schema.children?.map((child) => renderNode(child))}
                </Row>
            </div>
        </Col>
    );
};
