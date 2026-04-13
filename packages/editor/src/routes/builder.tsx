import {useMemo, useState} from 'react';
import {createFileRoute} from '@tanstack/react-router';
import {createDesigner} from '@designable/core';
import {
    AuxToolWidget,
    ComponentTreeWidget,
    CompositePanel,
    Designer,
    GhostWidget,
    OutlineTreeWidget,
    ResourceWidget,
    SettingsPanel,
    StudioPanel,
    Viewport,
    Workspace,
    WorkspacePanel,
} from '@designable/react';
import {SettingsForm} from '@designable/react-settings-form';
import {SchemaToolbar} from '../components/SchemaToolbar';
import {AppstoreOutlined, LayoutOutlined, MenuOutlined} from '@ant-design/icons';

// 从 @designable/formily-antd 导入标准物料组件
import {
    ArrayTable,
    Card,
    Cascader,
    Checkbox,
    DatePicker,
    Field,
    Form,
    FormLayout,
    Input,
    NumberPicker,
    Password,
    Radio,
    Select,
    Space,
    Text,
    TimePicker,
} from '@designable/formily-antd';

// 导入自定义组件
import {FormBlock} from '../materials/FormBlock';
import {BusinessInput} from '../materials/BusinessInput';
import {BusinessSelect} from '../materials/BusinessSelect';
import {BusinessRadio} from '../materials/BusinessRadio';
import {BusinessDate} from '../materials/BusinessDate';
import {BusinessDateRange} from '../materials/BusinessDateRange';
import {BusinessCheckbox} from '../materials/BusinessCheckbox';
import {BusinessTable} from '../materials/BusinessTable';
import {BusinessNumberInput} from '../materials/BusinessNumberInput';
import {BusinessTextArea} from '../materials/BusinessTextArea';
import {BusinessSwitch} from '../materials/BusinessSwitch';
import {BusinessFileUpload} from '../materials/BusinessFileUpload';
import {BusinessTime} from '../materials/BusinessTime';
import {BusinessCustom} from '../materials/BusinessCustom';
import {BusinessPersonSelect} from '../materials/BusinessPersonSelect';
import {TableColumnSetter} from '../components/setters/TableColumnSetter';
import {ColumnAdvancedSetter} from '../components/setters/ColumnAdvancedSetter';

// Antd v4 全局样式
import 'antd/dist/antd.css';
// Designable 基础布局样式
import '@designable/react/dist/designable.react.umd.production.css';
// Designable 属性表单样式
import '@designable/react-settings-form/dist/designable.settings-form.umd.production.css';

export default function FormBuilder() {
    const engine = useMemo(
        () =>
            createDesigner({
                rootComponentName: 'Form',
            }),
        []
    );

    // 视口模式状态管理
    const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>(() => {
        return (localStorage.getItem('dy-form-viewport-mode') as 'desktop' | 'mobile') || 'desktop';
    });

    // 计算视口宽度样式
    const viewportStyle = {
        margin: 'auto',
        width: viewportMode === 'mobile' ? 500 : '100%',
        maxWidth: viewportMode === 'mobile' ? 500 : '100%',
    };

    return (
        // @ts-expect-error - Designer accepts children through Layout component
        <Designer engine={engine}>
            {/* @ts-expect-error - StudioPanel accepts children */}
            <StudioPanel
                logo={<div style={{padding: '16px', color: 'white'}}>表单设计器</div>}
                actions={<SchemaToolbar viewportMode={viewportMode} onViewportChange={setViewportMode}/>}
            >
                {/* 左侧：物料与大纲区 */}
                {/* @ts-expect-error - CompositePanel accepts children */}
                <CompositePanel defaultOpen>
                    {/* 标准组件 Tab - 物料区（最前面） */}
                    {/* @ts-expect-error - CompositePanel.Item is a valid component */}
                    <CompositePanel.Item title="标准组件" icon={<LayoutOutlined/>}>
                        <ResourceWidget
                            title="标准容器"
                            sources={[FormBlock.Resource!]}
                        />
                        <ResourceWidget
                            title="标准字段"
                            sources={[BusinessInput.Resource!, BusinessSelect.Resource!, BusinessRadio.Resource!, BusinessDate.Resource!, BusinessDateRange.Resource!, BusinessCheckbox.Resource!, BusinessTable.Resource!, BusinessNumberInput.Resource!, BusinessTextArea.Resource!, BusinessSwitch.Resource!, BusinessFileUpload.Resource!, BusinessTime.Resource!, BusinessCustom.Resource!, BusinessPersonSelect.Resource!]}
                        />
                    </CompositePanel.Item>
                    {/* 组件 Tab - 物料区 */}
                    {/* @ts-expect-error - CompositePanel.Item is a valid component */}
                    <CompositePanel.Item title="组件" icon={<AppstoreOutlined/>}>
                        <ResourceWidget
                            title="基础输入"
                            sources={[Input, Password, NumberPicker, Text]}
                        />
                        <ResourceWidget
                            title="选择组件"
                            sources={[Select, Radio, Checkbox, Cascader]}
                        />
                        <ResourceWidget
                            title="日期时间"
                            sources={[DatePicker, TimePicker]}
                        />
                        <ResourceWidget
                            title="布局组件"
                            sources={[FormLayout, Card, Space]}
                        />
                        <ResourceWidget
                            title="表格"
                            sources={[ArrayTable]}
                        />
                    </CompositePanel.Item>
                    {/* 大纲树 Tab */}
                    {/* @ts-expect-error - CompositePanel.Item is a valid component */}
                    <CompositePanel.Item title="大纲树" icon={<MenuOutlined/>}>
                        <OutlineTreeWidget/>
                    </CompositePanel.Item>
                </CompositePanel>

                {/* 中间：核心画布区 */}
                {/* @ts-expect-error - Workspace accepts children */}
                <Workspace id="form">
                    {/* @ts-expect-error - WorkspacePanel accepts children */}
                    <WorkspacePanel style={{flex: 1, minWidth: 0, display: 'flex'}}>
                        <Viewport
                            style={viewportStyle}
                            placeholder={
                                <div
                                    style={{
                                        height: '100%',
                                        width: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: '#f0f2f5',
                                        color: '#999',
                                    }}
                                >
                                    从左侧拖拽组件到此处
                                </div>
                            }
                        >
                            {/* 辅助工具 - 显示拖拽手柄、选中框等 */}
                            <AuxToolWidget/>
                            {/* 幽灵组件 - 拖拽时的预览 */}
                            <GhostWidget/>
                            {/* 画布渲染区 - 根据 AST 渲染真实组件 */}
                            <ComponentTreeWidget
                                components={{
                                    Form,
                                    Field,
                                    Input,
                                    Select,
                                    Password,
                                    NumberPicker,
                                    Text,
                                    Radio,
                                    Checkbox,
                                    Cascader,
                                    DatePicker,
                                    TimePicker,
                                    FormLayout,
                                    Card,
                                    Space,
                                    FormBlock,
                                    BusinessInput,
                                    BusinessSelect,
                                    BusinessRadio,
                                    BusinessDate,
                                    BusinessDateRange,
                                    BusinessCheckbox,
                                    BusinessTable,
                                    BusinessNumberInput,
                                    BusinessTextArea,
                                    BusinessSwitch,
                                    BusinessFileUpload,
                                    BusinessTime,
                                    BusinessCustom,
                                    BusinessPersonSelect,
                                }}
                            />
                        </Viewport>
                    </WorkspacePanel>
                </Workspace>

                {/* 右侧：属性配置区 */}
                {/* @ts-expect-error - SettingsPanel accepts children */}
                <SettingsPanel title="属性配置">
                    <SettingsForm components={{TableColumnSetter, ColumnAdvancedSetter}}/>
                </SettingsPanel>
            </StudioPanel>
        </Designer>
    );
}

export const Route = createFileRoute('/builder')({
    component: FormBuilder,
});