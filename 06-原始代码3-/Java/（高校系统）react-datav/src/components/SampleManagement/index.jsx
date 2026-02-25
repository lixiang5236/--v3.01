import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Table, 
  Modal, 
  Form,
  Input,
  Select,
  Upload,
  message,
  Tag,
  Space,
  Divider,
  Popconfirm,
  Tooltip
} from 'antd';
import { 
  UploadOutlined,
  DownloadOutlined,
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  FileExcelOutlined,
  FileTextOutlined,
  FileJsonOutlined
} from '@ant-design/icons';

const { Option } = Select;
const { TextArea } = Input;

const SampleManagement = ({ isVisible, onClose }) => {
  const [samples, setSamples] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingSample, setEditingSample] = useState(null);
  const [previewSample, setPreviewSample] = useState(null);
  const [form] = Form.useForm();

  // 模拟样本数据
  const mockSamples = [
    {
      id: 'sample_001',
      name: '政务大厅服务评价对话',
      description: '来自微博的政务大厅服务相关评论集合',
      platform: 'weibo',
      dialogCount: 15,
      commentCount: 47,
      createdAt: '2024-01-15',
      status: 'active'
    },
    {
      id: 'sample_002',
      name: '社保政策咨询问答',
      description: '知乎平台上关于社保政策的问答对话',
      platform: 'zhihu',
      dialogCount: 8,
      commentCount: 32,
      createdAt: '2024-01-16',
      status: 'active'
    },
    {
      id: 'sample_003',
      name: '城市管理建议收集',
      description: '政务留言板上的城市管理相关建议',
      platform: 'government',
      dialogCount: 12,
      commentCount: 28,
      createdAt: '2024-01-17',
      status: 'inactive'
    }
  ];

  useEffect(() => {
    setSamples(mockSamples);
  }, []);

  const showModal = (sample = null) => {
    setEditingSample(sample);
    if (sample) {
      form.setFieldsValue(sample);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      
      if (editingSample) {
        // 更新样本
        setSamples(samples.map(sample => 
          sample.id === editingSample.id 
            ? { ...sample, ...values, updatedAt: new Date().toISOString() }
            : sample
        ));
        message.success('样本更新成功');
      } else {
        // 创建新样本
        const newSample = {
          id: `sample_${Date.now()}`,
          ...values,
          dialogCount: 0,
          commentCount: 0,
          createdAt: new Date().toISOString().split('T')[0],
          status: 'active'
        };
        setSamples([newSample, ...samples]);
        message.success('样本创建成功');
      }
      
      setIsModalVisible(false);
      form.resetFields();
      setEditingSample(null);
      
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
    setEditingSample(null);
  };

  const handleDelete = (sampleId) => {
    setSamples(samples.filter(sample => sample.id !== sampleId));
    message.success('样本删除成功');
  };

  const handlePreview = (sample) => {
    setPreviewSample(sample);
  };

  const handleExport = (sample, format) => {
    message.info(`正在导出 ${sample.name} 为 ${format} 格式...`);
    // 这里应该调用实际的导出功能
  };

  const handleImport = (file) => {
    message.success(`成功导入文件: ${file.name}`);
    return false; // 阻止自动上传
  };

  const getPlatformTag = (platform) => {
    const platformConfig = {
      weibo: { color: 'blue', text: '微博' },
      zhihu: { color: 'purple', text: '知乎' },
      government: { color: 'green', text: '政务网站' },
      forum: { color: 'orange', text: '论坛' }
    };
    
    const config = platformConfig[platform] || { color: 'default', text: platform };
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const getStatusTag = (status) => {
    return status === 'active' 
      ? <Tag color="success">活跃</Tag> 
      : <Tag color="default">非活跃</Tag>;
  };

  const columns = [
    {
      title: '样本名称',
      dataIndex: 'name',
      key: 'name',
      width: 200
    },
    {
      title: '平台',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform) => getPlatformTag(platform),
      width: 100
    },
    {
      title: '对话数',
      dataIndex: 'dialogCount',
      key: 'dialogCount',
      width: 80
    },
    {
      title: '评论数',
      dataIndex: 'commentCount',
      key: 'commentCount',
      width: 80
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => getStatusTag(status),
      width: 80
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 120
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="预览">
            <Button 
              icon={<EyeOutlined />} 
              size="small" 
              onClick={() => handlePreview(record)}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button 
              icon={<EditOutlined />} 
              size="small" 
              onClick={() => showModal(record)}
            />
          </Tooltip>
          <Tooltip title="导出">
            <Select
              size="small"
              defaultValue="json"
              style={{ width: 80 }}
              onChange={(value) => handleExport(record, value)}
            >
              <Option value="json">JSON</Option>
              <Option value="csv">CSV</Option>
              <Option value="txt">TXT</Option>
            </Select>
          </Tooltip>
          <Popconfirm
            title="确定要删除这个样本吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Tooltip title="删除">
              <Button 
                icon={<DeleteOutlined />} 
                size="small" 
                danger
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      )
    }
  ];

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        width: '90%',
        height: '90%',
        background: '#fff',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* 头部 */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ margin: 0 }}>对话样本管理</h2>
          <Space>
            <Upload
              accept=".json,.csv,.txt"
              showUploadList={false}
              beforeUpload={handleImport}
            >
              <Button icon={<UploadOutlined />}>导入样本</Button>
            </Upload>
            <Button 
              icon={<PlusOutlined />} 
              type="primary" 
              onClick={() => showModal()}
            >
              新建样本
            </Button>
            <Button onClick={onClose}>关闭</Button>
          </Space>
        </div>

        {/* 内容区域 */}
        <div style={{ flex: 1, padding: '20px', overflow: 'auto' }}>
          <Card>
            <Table 
              dataSource={samples} 
              columns={columns} 
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </div>
      </div>

      {/* 样本编辑模态框 */}
      <Modal
        title={editingSample ? "编辑样本" : "新建样本"}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="样本名称"
            rules={[{ required: true, message: '请输入样本名称' }]}
          >
            <Input placeholder="请输入样本名称" />
          </Form.Item>
          
          <Form.Item
            name="platform"
            label="数据来源平台"
            rules={[{ required: true, message: '请选择平台' }]}
          >
            <Select placeholder="请选择平台">
              <Option value="weibo">微博</Option>
              <Option value="zhihu">知乎</Option>
              <Option value="government">政务网站</Option>
              <Option value="forum">论坛</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="description"
            label="样本描述"
            rules={[{ required: true, message: '请输入样本描述' }]}
          >
            <TextArea placeholder="请输入样本描述" rows={4} />
          </Form.Item>
          
          <Form.Item
            name="status"
            label="状态"
          >
            <Select defaultValue="active">
              <Option value="active">活跃</Option>
              <Option value="inactive">非活跃</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* 样本预览模态框 */}
      {previewSample && (
        <Modal
          title={`样本预览: ${previewSample.name}`}
          visible={!!previewSample}
          onCancel={() => setPreviewSample(null)}
          footer={null}
          width={800}
        >
          <div>
            <div style={{ marginBottom: '16px' }}>
              <strong>基本信息:</strong>
              <div style={{ marginLeft: '16px', marginTop: '8px' }}>
                <p>平台: {getPlatformTag(previewSample.platform)}</p>
                <p>状态: {getStatusTag(previewSample.status)}</p>
                <p>创建时间: {previewSample.createdAt}</p>
                <p>对话数量: {previewSample.dialogCount}</p>
                <p>评论数量: {previewSample.commentCount}</p>
              </div>
            </div>
            
            <Divider />
            
            <div>
              <strong>样本描述:</strong>
              <p style={{ marginTop: '8px' }}>{previewSample.description}</p>
            </div>
            
            <Divider />
            
            <div>
              <strong>导出选项:</strong>
              <div style={{ marginTop: '8px' }}>
                <Space>
                  <Button 
                    icon={<FileJsonOutlined />} 
                    onClick={() => handleExport(previewSample, 'json')}
                  >
                    导出JSON
                  </Button>
                  <Button 
                    icon={<FileExcelOutlined />} 
                    onClick={() => handleExport(previewSample, 'csv')}
                  >
                    导出CSV
                  </Button>
                  <Button 
                    icon={<FileTextOutlined />} 
                    onClick={() => handleExport(previewSample, 'txt')}
                  >
                    导出TXT
                  </Button>
                </Space>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SampleManagement;