import {useState, useEffect, useRef, useMemo} from 'react';
import {Button, Space, Modal, Input, message, Radio, Tabs} from 'antd';
import {useDesigner} from '@designable/react';
import {transformToTreeNode} from '@designable/formily-transformer';
import {MobileOutlined, DesktopOutlined, CopyOutlined, ImportOutlined, EyeOutlined} from '@ant-design/icons';
import {transformTreeNodeToDSL} from '../transformer/schema2dsl';
import {transformDSLToSchema} from '../transformer/dsl2schema';
import {DynamicForm, MobileDynamicForm, FormDescriptions, MobileFormDescriptions} from '@dy-form/components';
import type {FormSchema, FormElement, TFormBlock, TOption, TTable, DataSourceFetchers} from '@dy-form/components';
import type {KV} from '@dy-form/components';
import 'antd/dist/antd.css';
import '@dy-form/components/src/styles/desktop.less';
import '@dy-form/components/src/styles/mobile.less';

// ========== Mock 数据生成 ==========

/** 从数组中随机取一项 */
function pick<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

/** 从数组中随机取多项 */
function pickMulti<T>(arr: T[], min = 1, max = 3): T[] {
    const count = Math.min(arr.length, min + Math.floor(Math.random() * (max - min + 1)));
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

/** 生成随机日期字符串 */
function randomDate(): string {
    const year = 2020 + Math.floor(Math.random() * 6);
    const month = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
    const day = String(1 + Math.floor(Math.random() * 28)).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

/** 生成随机姓名 */
function randomName(): string {
    const surnames = ['张', '李', '王', '赵', '刘', '陈', '杨', '黄', '周', '吴'];
    const names = ['伟', '芳', '娜', '敏', '静', '强', '磊', '洋', '勇', '艳', '杰', '涛', '明', '超', '秀英'];
    return pick(surnames) + pick(names);
}

/** 生成随机手机号 */
function randomPhone(): string {
    const prefixes = ['138', '139', '150', '151', '186', '188', '199'];
    return pick(prefixes) + String(Math.floor(Math.random() * 100000000)).padStart(8, '0');
}

/** 生成随机邮箱 */
function randomEmail(): string {
    const domains = ['qq.com', '163.com', 'gmail.com', 'outlook.com'];
    const name = 'user' + Math.floor(Math.random() * 10000);
    return `${name}@${pick(domains)}`;
}

/** 根据字段类型生成 mock 值 */
function mockFieldValue(element: FormElement): any {
    const optElement = element as TOption;
    const ds = optElement.datasource;

    switch (element.type) {
        case 'text':
            if (element.title?.includes('姓名') || element.title?.includes('用户名') || element.name.includes('name')) return randomName();
            if (element.title?.includes('手机') || element.title?.includes('电话') || element.name.includes('phone')) return randomPhone();
            if (element.title?.includes('邮箱') || element.title?.includes('邮件') || element.name.includes('email')) return randomEmail();
            if (element.title?.includes('地址') || element.name.includes('address')) return '广东省深圳市南山区科技园路' + Math.floor(Math.random() * 100) + '号';
            //@ts-ignore
            if (element.prefix === '¥') return (Math.random() * 10000).toFixed(2);
            return ['示例文本', '测试内容', 'Mock 数据', 'ABC123'][Math.floor(Math.random() * 4)];

        case 'number':
            if (element.title?.includes('年龄') || element.name.includes('age')) return 20 + Math.floor(Math.random() * 30);
            if (element.title?.includes('分数') || element.name.includes('score')) return 60 + Math.floor(Math.random() * 40);
            const numMin = (element as any).min ?? 0;
            const numMax = (element as any).max ?? 100;
            return numMin + Math.floor(Math.random() * (numMax - numMin + 1));

        case 'textArea':
            return '这是一段自动生成的示例文本，用于展示表单只读预览效果。';

        case 'select':
        case 'radio':
            if (ds && ds.length > 0) {
                return pick(ds).value;
            }
            return 'option_' + Math.floor(Math.random() * 10);

        case 'checkbox':
            if (ds && ds.length > 0) {
                return pickMulti(ds).map(item => item.value);
            }
            return [];

        case 'switch':
            return Math.random() > 0.5;

        case 'rate':
            return 1 + Math.floor(Math.random() * 5);

        case 'date':
            return randomDate();

        case 'dateRange':
            const start = randomDate();
            const endDate = new Date(start);
            endDate.setDate(endDate.getDate() + 1 + Math.floor(Math.random() * 30));
            const end = endDate.toISOString().slice(0, 10);
            return [start, end];

        case 'time':
            const h = String(Math.floor(Math.random() * 24)).padStart(2, '0');
            const m = String(Math.floor(Math.random() * 60)).padStart(2, '0');
            return `${h}:${m}`;

        case 'file':
            return 'mock_file_code_' + Math.floor(Math.random() * 1000);

        case 'table': {
            const table = element as TTable;
            const rowCount = 2 + Math.floor(Math.random() * 3); // 2~4 行
            const rows: Record<string, any>[] = [];
            for (let i = 0; i < rowCount; i++) {
                const row: Record<string, any> = {};
                for (const col of table.columns || []) {
                    // @ts-ignore
                    if (col.datasource && col.datasource.length > 0) {
                        // @ts-ignore
                        row[col.name] = pick(col.datasource).value;
                    } else {
                        // 根据列类型生成值
                        switch (col.type) {
                            case 'select':
                                row[col.name] = 'opt_' + Math.floor(Math.random() * 10);
                                break;
                            case 'number':
                                row[col.name] = Math.floor(Math.random() * 100);
                                break;
                            case 'date':
                                row[col.name] = randomDate();
                                break;
                            case 'textArea':
                                row[col.name] = '示例内容';
                                break;
                            default:
                                row[col.name] = col.title?.includes('姓名') || col.name.includes('name') ? randomName() : '示例' + (i + 1);
                        }
                    }
                }
                rows.push(row);
            }
            return rows;
        }

        default:
            return 'mock_value';
    }
}

/**
 * 根据 DSL schema 递归生成 mock 数据
 * 遍历 formBlock 的 children 和顶层字段，为每个字段按类型生成随机值
 */
function generateMockValues(schema: FormSchema): Record<string, any> {
    const values: Record<string, any> = {};

    for (const node of schema) {
        if (node.type === 'formBlock') {
            // formBlock 的 children 不需要嵌套在 block name 下，字段直接平铺在 values 中
            for (const child of (node as TFormBlock).children || []) {
                const element = child as FormElement;
                if (element.hidden) continue;
                values[element.name] = mockFieldValue(element);
            }
        } else {
            const element = node as FormElement;
            if (element.hidden) continue;
            values[element.name] = mockFieldValue(element);
        }
    }

    return values;
}

/**
 * 从 DSL schema 中提取所有本地 datasource，合并为一个全局数据源映射
 * key 为字段 name，value 为该字段的 datasource 列表
 * 用于 FormDescriptions 中 $datasource 远程数据源的 value → label 翻译
 */
function generateMockDataSources(schema: FormSchema): Record<string, KV[]> {
    const result: Record<string, KV[]> = {};

    for (const node of schema) {
        const children = node.type === 'formBlock'
            ? (node as TFormBlock).children || []
            : [node];

        for (const child of children) {
            const element = child as FormElement;
            const optElement = element as TOption;

            // 字段级别的本地 datasource
            if (optElement.datasource && optElement.datasource.length > 0) {
                result[element.name] = optElement.datasource;
            }

            // 表格列级别的 datasource
            if (element.type === 'table') {
                for (const col of (element as TTable).columns || []) {
                    const optCol = col as TOption;
                    if (optCol.datasource && optCol.datasource.length > 0) {
                        result[col.name] = optCol.datasource;
                    }
                }
            }
        }
    }

    return result;
}

/**
 * 为 DynamicForm 预览构造 DataSourceFetchers：
 *  - 有本地 datasource 的字段：将本地数据包装为 async fetcher，供预览时展示选项
 *  - 只有 $datasource 标识但无本地数据的字段：注册返回空数组的占位 fetcher，
 *    避免运行时因 dataSources 为 undefined 而静默跳过渲染逻辑
 *
 * key 对应 schema.$datasource 中的方法名（逗号前部分）
 */
function generatePreviewDataSources(schema: FormSchema): DataSourceFetchers {
    const fetchers: DataSourceFetchers = {};

    const processElement = (element: FormElement) => {
        const optElement = element as TOption;
        const $ds = optElement.$datasource;
        if (!$ds) return;

        // 取方法名（去掉参数部分）
        const fetcherKey = $ds.split(',')[0].trim();
        if (!fetcherKey || fetchers[fetcherKey]) return; // 已注册则跳过

        const localData = optElement.datasource;
        if (localData && localData.length > 0) {
            // 本地有数据：包装为 fetcher，预览时直接返回本地选项
            fetchers[fetcherKey] = async () => localData;
        } else {
            // 远端方法无本地数据：注册占位 fetcher，返回空数组，让组件正常渲染
            fetchers[fetcherKey] = async () => [];
        }
    };

    for (const node of schema) {
        if (node.type === 'formBlock') {
            for (const child of (node as TFormBlock).children || []) {
                processElement(child as FormElement);
            }
        } else {
            processElement(node as FormElement);
        }

        // 处理表格列中的 $datasource
        if (node.type === 'table') {
            for (const col of (node as TTable).columns || []) {
                processElement(col as unknown as FormElement);
            }
        }
    }

    return fetchers;
}

/**
 * 生成 mock 文件详情映射
 * key 为 mock 生成的 fileCode，value 为模拟的文件信息
 */
function generateMockFileMap(schema: FormSchema, values: Record<string, any>): Record<string, {
    name: string;
    url?: string
}> {
    const fileMap: Record<string, { name: string; url?: string }> = {};

    const mockFileNames = [
        '项目需求文档.pdf', '合同附件.docx', '数据报表.xlsx',
        '会议纪要.pdf', '产品截图.png', '系统日志.txt',
        '设计稿v2.psd', '用户手册.pdf',
    ];

    for (const node of schema) {
        const children = node.type === 'formBlock'
            ? (node as TFormBlock).children || []
            : [node];

        for (const child of children) {
            const element = child as FormElement;
            if (element.type !== 'file') continue;

            const val = values[element.name];
            if (!val) continue;

            const codes: string[] = Array.isArray(val) ? val : [val];
            for (const code of codes) {
                if (!fileMap[code]) {
                    fileMap[code] = {
                        name: mockFileNames[Math.floor(Math.random() * mockFileNames.length)],
                        url: undefined, // mock 场景不提供真实 URL
                    };
                }
            }
        }
    }

    return fileMap;
}

// ========== Mock 数据生成 END ==========

const VIEWPORT_STORAGE_KEY = 'dy-form-viewport-mode';

export interface SchemaToolbarProps {
    viewportMode: 'desktop' | 'mobile';
    onViewportChange?: (mode: 'desktop' | 'mobile') => void;
}

export const SchemaToolbar = ({viewportMode, onViewportChange}: SchemaToolbarProps) => {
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
    // 根据 DSL schema 生成的 mock 数据，仅在预览弹窗打开时计算
    const mockValues = useMemo(() => {
        if (!previewDSL) return {};
        return generateMockValues(previewDSL);
    }, [previewDSL]);
    // 从 schema 中提取的所有本地数据源（供 FormDescriptions 的 value→label 翻译使用）
    const mockDataSources = useMemo(() => {
        if (!previewDSL) return {};
        return generateMockDataSources(previewDSL);
    }, [previewDSL]);
    // 预览用的远端数据源 fetcher 字典（供 DynamicForm 的 $datasource 字段使用）
    // 本地有 datasource 数据的字段：包装为 fetcher 让选项可正常展示
    // 只有 $datasource 标识但无本地数据的字段：注册占位 fetcher（返回空数组），避免组件静默跳过渲染逻辑
    const previewDataSources = useMemo(() => {
        if (!previewDSL) return {};
        return generatePreviewDataSources(previewDSL);
    }, [previewDSL]);
    // mock 文件详情映射
    const mockFileMap = useMemo(() => {
        if (!previewDSL) return {};
        return generateMockFileMap(previewDSL, mockValues);
    }, [previewDSL, mockValues]);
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
            const tree = transformToTreeNode({schema: schemaObj}, {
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
                        <DesktopOutlined/> PC 端
                    </Radio.Button>
                    <Radio.Button value="mobile">
                        <MobileOutlined/> 移动端
                    </Radio.Button>
                </Radio.Group>

                <Button onClick={() => {
                    setSchemaCode('');
                    setDSLCode('');
                    setImportActiveTab('schema');
                    setImportVisible(true);
                }}>
                    <ImportOutlined/> 导入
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
                                    style={{fontFamily: 'monospace'}}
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
                                    style={{fontFamily: 'monospace'}}
                                />
                            ),
                        },
                    ]}
                />
            </Modal>

            {/* 导出业务 DSL 查看弹窗 */}
            <Modal
                title={
                    <span style={{display: 'inline-flex', alignItems: 'center', gap: '8px'}}>
            查看业务 DSL
            <CopyOutlined
                onClick={handleCopyDSL}
                style={{cursor: 'pointer', fontSize: '14px', color: '#1890ff', marginTop: '2px'}}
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
                    style={{fontFamily: 'monospace', backgroundColor: '#f5f5f5'}}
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
                    <div style={{
                        marginBottom: 16,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        {/* 视口切换 */}
                        <Radio.Group
                            value={previewMode}
                            onChange={(e) => setPreviewMode(e.target.value)}
                            size="small"
                        >
                            <Radio.Button value="desktop">
                                <DesktopOutlined/> PC 端
                            </Radio.Button>
                            <Radio.Button value="mobile">
                                <MobileOutlined/> 移动端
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
                                <EyeOutlined/> 只读预览
                            </Radio.Button>
                        </Radio.Group>
                    </div>

                    {/* 只读预览模式 - 桌面端 */}
                    {previewType === 'description' && previewMode === 'desktop' && previewDSL && (
                        <div style={{width: '100%', margin: '0 auto'}}>
                            <FormDescriptions
                                schema={previewDSL}
                                values={Object.keys(formValuesRef.current).length > 0 ? formValuesRef.current : mockValues}
                                column={3}
                                bordered
                                dataSources={mockDataSources}
                                fileMap={mockFileMap as any}
                            />
                        </div>
                    )}

                    {/* 只读预览模式 - 移动端 */}
                    {previewType === 'description' && previewMode === 'mobile' && previewDSL && (
                        <div style={{
                            width: '100%',
                            maxWidth: '448px',
                            margin: '0 auto',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            minHeight: 200,
                        }}>
                            <MobileFormDescriptions
                                schema={previewDSL}
                                values={Object.keys(formValuesRef.current).length > 0 ? formValuesRef.current : mockValues}
                                dataSources={mockDataSources}
                                fileMap={mockFileMap as any}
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
                                dataSources={previewDataSources}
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
                                    dataSources={previewDataSources}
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
