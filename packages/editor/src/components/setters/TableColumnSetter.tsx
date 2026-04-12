import {useState} from 'react';
import {Button, Input, Modal, Popconfirm, Select, Space, Table, Tag} from 'antd';
import {DeleteOutlined, EditOutlined, PlusOutlined, SettingOutlined} from '@ant-design/icons';
import {observer} from '@formily/react';

export interface IColumn {
    title?: string;
    name?: string;
    width?: number;
    type?: 'text' | 'select' | 'date';
    datasource?: Array<{ label: string; value: string }>;
}

/**
 * TableColumnSetter - 表格列配置自定义设置器
 *
 * 在弹窗中提供宽敞的配置空间，支持：
 * - 列标题、字段名、列宽、控件类型的配置
 * - 下拉选项数据的配置（当控件类型为 select 时）
 * - 添加、删除、上移、下移列配置
 */
export const TableColumnSetter = observer((props: { value?: IColumn[]; onChange?: (val: IColumn[]) => void }) => {
    const [visible, setVisible] = useState(false);
    const [tempColumns, setTempColumns] = useState<IColumn[]>([]);

    // 打开弹窗时，深拷贝一份当前数据
    const handleOpen = () => {
        setTempColumns(JSON.parse(JSON.stringify(props.value || [])));
        setVisible(true);
    };

    // 保存并写回 AST
    const handleSave = () => {
        props.onChange?.(tempColumns);
        setVisible(false);
    };

    // 添加新列
    const handleAddColumn = () => {
        setTempColumns([
            ...tempColumns,
            {title: '', name: '', type: 'text', width: undefined},
        ]);
    };

    // 删除列
    const handleDeleteColumn = (index: number) => {
        const newCols = [...tempColumns];
        newCols.splice(index, 1);
        setTempColumns(newCols);
    };

    // 上移列
    const handleMoveUp = (index: number) => {
        if (index === 0) return;
        const newCols = [...tempColumns];
        [newCols[index - 1], newCols[index]] = [newCols[index], newCols[index - 1]];
        setTempColumns(newCols);
    };

    // 下移列
    const handleMoveDown = (index: number) => {
        if (index === tempColumns.length - 1) return;
        const newCols = [...tempColumns];
        [newCols[index], newCols[index + 1]] = [newCols[index + 1], newCols[index]];
        setTempColumns(newCols);
    };

    // 更新列配置
    const handleUpdateColumn = (index: number, field: keyof IColumn, value: unknown) => {
        const newCols = [...tempColumns];
        newCols[index] = {...newCols[index], [field]: value};
        setTempColumns(newCols);
    };

    // 弹窗内的表格列定义
    const editorColumns = [
        {
            title: '列标题',
            dataIndex: 'title',
            key: 'title',
            width: 150,
            render: (_: never, record: IColumn, index: number) => (
                <Input
                    value={record.title || ''}
                    onChange={(e) => handleUpdateColumn(index, 'title', e.target.value)}
                    placeholder="请输入列标题"
                    size="small"
                />
            ),
        },
        {
            title: '字段名',
            dataIndex: 'name',
            key: 'name',
            width: 120,
            render: (_: never, record: IColumn, index: number) => (
                <Input
                    value={record.name || ''}
                    onChange={(e) => handleUpdateColumn(index, 'name', e.target.value)}
                    placeholder="字段名"
                    size="small"
                />
            ),
        },
        {
            title: '列宽',
            dataIndex: 'width',
            key: 'width',
            width: 80,
            render: (_: never, record: IColumn, index: number) => (
                <Input
                    type="number"
                    value={record.width ?? ''}
                    onChange={(e) => handleUpdateColumn(index, 'width', e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="自动"
                    size="small"
                    style={{width: 70}}
                />
            ),
        },
        {
            title: '控件类型',
            dataIndex: 'type',
            key: 'type',
            width: 120,
            render: (_: never, record: IColumn, index: number) => (
                <Select
                    value={record.type || 'text'}
                    onChange={(value) => handleUpdateColumn(index, 'type', value)}
                    options={[
                        {label: '文本输入', value: 'text'},
                        {label: '下拉选择', value: 'select'},
                        {label: '日期选择', value: 'date'},
                    ]}
                    size="small"
                    style={{width: 100}}
                />
            ),
        },
        {
            title: '选项配置',
            dataIndex: 'datasource',
            key: 'datasource',
            width: 100,
            render: (_: never, record: IColumn, index: number) => {
                if (record.type !== 'select') {
                    return <span style={{color: '#999'}}>无需配置</span>;
                }
                const count = record.datasource?.length || 0;
                return (
                    <Button
                        size="small"
                        onClick={() => handleOpenDatasourceModal(index)}
                    >
                        配置选项 {count > 0 && <Tag color="blue">{count}</Tag>}
                    </Button>
                );
            },
        },
        {
            title: '操作',
            key: 'actions',
            width: 150,
            render: (_: never, __: never, index: number) => (
                <Space size="small">
                    <Button
                        size="small"
                        icon={<EditOutlined/>}
                        onClick={() => handleMoveUp(index)}
                        disabled={index === 0}
                        title="上移"
                    />
                    <Button
                        size="small"
                        icon={<EditOutlined/>}
                        onClick={() => handleMoveDown(index)}
                        disabled={index === tempColumns.length - 1}
                        title="下移"
                        style={{transform: 'rotate(180deg)'}}
                    />
                    <Popconfirm
                        title="确定删除？"
                        onConfirm={() => handleDeleteColumn(index)}
                        okText="确定"
                        cancelText="取消"
                    >
                        <Button danger size="small" icon={<DeleteOutlined/>} title="删除"/>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    // 选项数据配置弹窗
    const [datasourceVisible, setDatasourceVisible] = useState(false);
    const [currentColumnIndex, setCurrentColumnIndex] = useState<number | null>(null);
    const [tempDatasource, setTempDatasource] = useState<Array<{ label: string; value: string }>>([]);

    const handleOpenDatasourceModal = (index: number) => {
        setCurrentColumnIndex(index);
        setTempDatasource(JSON.parse(JSON.stringify(tempColumns[index].datasource || [])));
        setDatasourceVisible(true);
    };

    const handleSaveDatasource = () => {
        if (currentColumnIndex !== null) {
            handleUpdateColumn(currentColumnIndex, 'datasource', tempDatasource);
        }
        setDatasourceVisible(false);
    };

    const handleAddDatasource = () => {
        setTempDatasource([...tempDatasource, {label: '', value: ''}]);
    };

    const handleDeleteDatasource = (index: number) => {
        const newDs = [...tempDatasource];
        newDs.splice(index, 1);
        setTempDatasource(newDs);
    };

    const handleUpdateDatasource = (index: number, field: 'label' | 'value', value: string) => {
        const newDs = [...tempDatasource];
        newDs[index] = {...newDs[index], [field]: value};
        setTempDatasource(newDs);
    };


    return (
        <div>
            <Button icon={<SettingOutlined/>} block onClick={handleOpen}>
                配置数据列 ({props.value?.length || 0} 列)
            </Button>

            <Modal
                title="表格列与子组件配置"
                open={visible}
                onOk={handleSave}
                onCancel={() => setVisible(false)}
                width={900}
                destroyOnClose
                okText="保存"
                cancelText="取消"
            >
                <Button
                    type="dashed"
                    block
                    icon={<PlusOutlined/>}
                    onClick={handleAddColumn}
                    style={{marginBottom: 16}}
                >
                    添加新列
                </Button>
                <Table
                    columns={editorColumns as any}
                    dataSource={tempColumns.map((c, i) => ({...c, key: i}))}
                    pagination={false}
                    bordered
                    size="small"
                    scroll={{y: 400}}
                />
            </Modal>

            {/* 选项数据配置弹窗 */}
            <Modal
                title="下拉选项配置"
                open={datasourceVisible}
                onOk={handleSaveDatasource}
                onCancel={() => setDatasourceVisible(false)}
                width={600}
                destroyOnClose
                okText="保存"
                cancelText="取消"
            >
                <Button
                    type="dashed"
                    block
                    icon={<PlusOutlined/>}
                    onClick={handleAddDatasource}
                    style={{marginBottom: 16}}
                >
                    添加选项
                </Button>
                <Table
                    columns={[
                        {
                            title: '标签',
                            key: 'label',
                            width: '50%',
                            render: (_, record: { label: string; value: string }, index: number) => (
                                <Input
                                    value={record.label}
                                    onChange={(e) => handleUpdateDatasource(index, 'label', e.target.value)}
                                    placeholder="选项标签"
                                    size="small"
                                />
                            ),
                        },
                        {
                            title: '值',
                            key: 'value',
                            width: '40%',
                            render: (_, record: { label: string; value: string }, index: number) => (
                                <Input
                                    value={record.value}
                                    onChange={(e) => handleUpdateDatasource(index, 'value', e.target.value)}
                                    placeholder="选项值"
                                    size="small"
                                />
                            ),
                        },
                        {
                            title: '操作',
                            key: 'action',
                            width: '10%',
                            render: (_, __, index: number) => (
                                <Button
                                    danger
                                    size="small"
                                    icon={<DeleteOutlined/>}
                                    onClick={() => handleDeleteDatasource(index)}
                                />
                            ),
                        },
                    ]}
                    dataSource={tempDatasource.map((d, i) => ({...d, key: i}))}
                    pagination={false}
                    bordered
                    size="small"
                />
            </Modal>
        </div>
    );
});
