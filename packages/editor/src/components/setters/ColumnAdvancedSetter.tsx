import React, { useState } from 'react';
import { Button, Modal, Input, Divider } from 'antd';
import { SettingOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { observer } from '@formily/react';

interface AdvancedProps {
  datasource?: Array<{ label: string; value: string }>;
  $datasource?: string;
}

export const ColumnAdvancedSetter = observer((props: { value: AdvancedProps | undefined; onChange: (val: AdvancedProps) => void }) => {
  const [visible, setVisible] = useState(false);
  // 临时状态，用于弹窗内编辑，避免实时污染外部表单，点击"确认"时才提交
  const [tempData, setTempData] = useState<AdvancedProps>({});

  const handleOpen = () => {
    // 弹窗打开时，深拷贝现有配置到临时状态
    setTempData(JSON.parse(JSON.stringify(props.value || { datasource: [], $datasource: '' })));
    setVisible(true);
  };

  const handleSave = () => {
    // 将临时状态写回 AST 树
    props.onChange(tempData);
    setVisible(false);
  };

  // 辅助函数：修改选项数据
  const updateOption = (index: number, key: 'label' | 'value', val: string) => {
    const newDs = [...(tempData.datasource || [])];
    newDs[index][key] = val;
    setTempData({ ...tempData, datasource: newDs });
  };

  const removeOption = (index: number) => {
    const newDs = [...(tempData.datasource || [])];
    newDs.splice(index, 1);
    setTempData({ ...tempData, datasource: newDs });
  };

  const addOption = () => {
    const newDs = [...(tempData.datasource || [])];
    newDs.push({ label: '', value: '' });
    setTempData({ ...tempData, datasource: newDs });
  };

  return (
    <div style={{ width: '100%', marginTop: 8 }}>
      <Button icon={<SettingOutlined />} size="small" block onClick={handleOpen}>
        配置子表单数据源
      </Button>

      <Modal
        title="子组件高级配置"
        open={visible}
        onOk={handleSave}
        onCancel={() => setVisible(false)}
        width={600} // 给足够宽敞的空间配置选项
        destroyOnClose
      >
        <div style={{ marginBottom: 16 }}>
          <h4>动态数据源标识</h4>
          <Input
            placeholder="请输入数据源标识，如 dict_type"
            value={tempData.$datasource}
            onChange={(e) => setTempData({ ...tempData, $datasource: e.target.value })}
          />
        </div>

        <Divider />

        <div>
          <h4>静态选项列表</h4>
          <div style={{ maxHeight: 300, overflowY: 'auto', marginBottom: 16 }}>
            {(tempData.datasource || []).map((item: { label: string; value: string }, index: number) => (
              <div key={index} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                <Input 
                  placeholder="显示名称 (Label)" 
                  value={item.label} 
                  onChange={(e) => updateOption(index, 'label', e.target.value)}
                />
                <Input 
                  placeholder="实际值 (Value)" 
                  value={item.value} 
                  onChange={(e) => updateOption(index, 'value', e.target.value)}
                />
                <Button danger type="text" icon={<DeleteOutlined />} onClick={() => removeOption(index)} />
              </div>
            ))}
          </div>
          <Button type="dashed" block icon={<PlusOutlined />} onClick={addOption}>
            添加一个选项
          </Button>
        </div>
      </Modal>
    </div>
  );
});
