import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Input, 
  Select, 
  Table, 
  Progress, 
  Tag, 
  Modal, 
  Form,
  Collapse,
  Alert,
  Tooltip,
  Switch,
  Space
} from 'antd';
import { 
  PlusOutlined, 
  SettingOutlined, 
  QuestionCircleOutlined,
  CaretRightOutlined,
  CloseOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  InfoCircleOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  SyncOutlined
} from '@ant-design/icons';

const { Option } = Select;
const { Panel } = Collapse;
const { TextArea } = Input;

const SpiderManagement = ({ isVisible, onClose }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [tutorialVisible, setTutorialVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // 模拟任务数据
  const mockTasks = [
    {
      id: 'task_001',
      name: '微博政务评论采集',
      platform: 'weibo',
      url: 'https://weibo.com/gov/comments',
      status: 'completed',
      progress: 100,
      collectedCount: 1247,
      createdAt: '2024-01-15 10:30:00',
      errorInfo: null
    },
    {
      id: 'task_002',
      name: '知乎政务问答分析',
      platform: 'zhihu',
      url: 'https://zhihu.com/topic/government',
      status: 'running',
      progress: 65,
      collectedCount: 856,
      createdAt: '2024-01-15 14:20:00',
      errorInfo: null
    },
    {
      id: 'task_003',
      name: '政务留言板监控',
      platform: 'government',
      url: 'https://liuyan.people.cn',
      status: 'failed',
      progress: 30,
      collectedCount: 0,
      createdAt: '2024-01-16 09:15:00',
      errorInfo: {
        type: 'auth_failed',
        message: '401 Unauthorized',
        solution: '认证失败，请检查账号凭证或登录状态',
        severity: 'high'
      }
    }
  ];

  useEffect(() => {
    setTasks(mockTasks);
  }, []);

  const getStatusTag = (status) => {
    const statusConfig = {
      pending: { color: 'default', text: '待开始', icon: <SyncOutlined spin /> },
      running: { color: 'processing', text: '进行中', icon: <SyncOutlined spin /> },
      completed: { color: 'success', text: '已完成', icon: <CheckCircleOutlined /> },
      failed: { color: 'error', text: '失败', icon: <CloseOutlined /> },
      retrying: { color: 'warning', text: '重试中', icon: <SyncOutlined spin /> }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return <Tag icon={config.icon} color={config.color}>{config.text}</Tag>;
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

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      
      // 创建新任务
      const newTask = {
        id: `task_${Date.now()}`,
        name: values.name,
        platform: values.platform,
        url: values.url,
        status: 'pending',
        progress: 0,
        collectedCount: 0,
        createdAt: new Date().toLocaleString(),
        errorInfo: null
      };

      setTasks([newTask, ...tasks]);
      setIsModalVisible(false);
      form.resetFields();
      
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const showTutorial = () => {
    setTutorialVisible(true);
  };

  const columns = [
    {
      title: '任务名称',
      dataIndex: 'name',
      key: 'name',
      width: 200
    },
    {
      title: '平台',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform) => getPlatformTag(platform),
      width: 120
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => getStatusTag(status),
      width: 120
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress, record) => (
        <Progress 
          percent={progress} 
          size="small" 
          status={record.status === 'failed' ? 'exception' : 'normal'}
        />
      ),
      width: 150
    },
    {
      title: '采集数量',
      dataIndex: 'collectedCount',
      key: 'collectedCount',
      width: 100
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space size="middle">
          <Button 
            size="small" 
            type="link"
            onClick={() => setSelectedTask(record)}
          >
            详情
          </Button>
          {record.status === 'failed' && (
            <Button 
              size="small" 
              type="link"
              danger
              onClick={() => handleRetryTask(record.id)}
            >
              重试
            </Button>
          )}
          <Button 
            size="small" 
            type="link"
            onClick={() => handleDeleteTask(record.id)}
          >
            删除
          </Button>
        </Space>
      )
    }
  ];

  const handleRetryTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: 'pending', progress: 0 }
        : task
    ));
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      width: collapsed ? '60px' : '500px',
      height: '100vh',
      background: 'rgba(0, 0, 0, 0.9)',
      zIndex: 1000,
      transition: 'width 0.3s ease',
      boxShadow: '-2px 0 8px rgba(0, 0, 0, 0.3)'
    }}>
      {/* 折叠按钮 */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '-30px',
        width: '30px',
        height: '60px',
        background: 'rgba(0, 0, 0, 0.9)',
        borderTopLeftRadius: '4px',
        borderBottomLeftRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '-2px 0 4px rgba(0, 0, 0, 0.2)'
      }} onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? <MenuUnfoldOutlined style={{ color: '#fff' }} /> : <MenuFoldOutlined style={{ color: '#fff' }} />}
      </div>

      {!collapsed && (
        <div style={{ padding: '20px', height: '100%', overflowY: 'auto' }}>
          {/* 头部 */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h2 style={{ color: '#fff', margin: 0 }}>爬虫任务管理</h2>
            <Space>
              <Tooltip title="使用教程">
                <Button 
                  icon={<QuestionCircleOutlined />} 
                  onClick={showTutorial}
                  size="small"
                />
              </Tooltip>
              <Button 
                icon={<PlusOutlined />} 
                type="primary" 
                onClick={showModal}
              >
                新建任务
              </Button>
              <Button icon={<CloseOutlined />} onClick={onClose} />
            </Space>
          </div>

          {/* 统计卡片 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
            <Card size="small" style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#1890ff', fontSize: '20px', fontWeight: 'bold' }}>
                  {tasks.length}
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>总任务数</div>
              </div>
            </Card>
            <Card size="small" style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#52c41a', fontSize: '20px', fontWeight: 'bold' }}>
                  {tasks.filter(t => t.status === 'completed').length}
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>已完成</div>
              </div>
            </Card>
            <Card size="small" style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#1890ff', fontSize: '20px', fontWeight: 'bold' }}>
                  {tasks.filter(t => t.status === 'running').length}
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>进行中</div>
              </div>
            </Card>
            <Card size="small" style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#ff4d4f', fontSize: '20px', fontWeight: 'bold' }}>
                  {tasks.filter(t => t.status === 'failed').length}
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>失败</div>
              </div>
            </Card>
          </div>

          {/* 任务列表 */}
          <Card 
            title="任务列表" 
            size="small"
            style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
            headStyle={{ color: '#fff', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}
          >
            <Table 
              dataSource={tasks} 
              columns={columns} 
              rowKey="id"
              pagination={{ pageSize: 5 }}
              size="small"
              style={{ background: 'transparent' }}
            />
          </Card>
        </div>
      )}

      {/* 新建任务模态框 */}
      <Modal
        title="新建爬虫任务"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="任务名称"
            rules={[{ required: true, message: '请输入任务名称' }]}
          >
            <Input placeholder="请输入任务名称" />
          </Form.Item>
          
          <Form.Item
            name="platform"
            label="目标平台"
            rules={[{ required: true, message: '请选择目标平台' }]}
          >
            <Select placeholder="请选择目标平台">
              <Option value="weibo">微博</Option>
              <Option value="zhihu">知乎</Option>
              <Option value="government">政务网站</Option>
              <Option value="forum">论坛</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="url"
            label="目标URL"
            rules={[{ required: true, message: '请输入目标URL' }]}
          >
            <Input placeholder="请输入目标URL" />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="任务描述"
          >
            <TextArea placeholder="请输入任务描述（可选）" rows={3} />
          </Form.Item>
        </Form>
      </Modal>

      {/* 使用教程模态框 */}
      <Modal
        title="爬虫使用教程"
        visible={tutorialVisible}
        onCancel={() => setTutorialVisible(false)}
        footer={null}
        width={800}
      >
        <Collapse defaultActiveKey={['1']}>
          <Panel header="1. 创建爬虫任务" key="1">
            <p>• 点击"新建任务"按钮</p>
            <p>• 填写任务名称和目标平台</p>
            <p>• 输入要采集的目标URL</p>
            <p>• 可选填写任务描述</p>
          </Panel>
          <Panel header="2. 任务状态说明" key="2">
            <p>• <Tag color="default">待开始</Tag> - 任务已创建，等待执行</p>
            <p>• <Tag color="processing">进行中</Tag> - 任务正在执行中</p>
            <p>• <Tag color="success">已完成</Tag> - 任务成功完成</p>
            <p>• <Tag color="error">失败</Tag> - 任务执行失败</p>
          </Panel>
          <Panel header="3. 错误处理" key="3">
            <p>• 失败任务会显示具体错误原因</p>
            <p>• 系统提供针对性的解决方案</p>
            <p>• 支持一键重试功能</p>
          </Panel>
          <Panel header="4. 数据使用" key="4">
            <p>• 采集完成的数据可直接用于对话分析</p>
            <p>• 支持导出为标准对话样本格式</p>
            <p>• 可批量添加到样本库中</p>
          </Panel>
        </Collapse>
      </Modal>

      {/* 任务详情模态框 */}
      {selectedTask && (
        <Modal
          title="任务详情"
          visible={!!selectedTask}
          onCancel={() => setSelectedTask(null)}
          footer={null}
          width={600}
        >
          <div>
            <p><strong>任务ID:</strong> {selectedTask.id}</p>
            <p><strong>任务名称:</strong> {selectedTask.name}</p>
            <p><strong>目标平台:</strong> {getPlatformTag(selectedTask.platform)}</p>
            <p><strong>目标URL:</strong> {selectedTask.url}</p>
            <p><strong>状态:</strong> {getStatusTag(selectedTask.status)}</p>
            <p><strong>进度:</strong> {selectedTask.progress}%</p>
            <p><strong>采集数量:</strong> {selectedTask.collectedCount}条</p>
            <p><strong>创建时间:</strong> {selectedTask.createdAt}</p>
            
            {selectedTask.errorInfo && (
              <Alert
                message="错误信息"
                description={
                  <div>
                    <p><strong>错误类型:</strong> {selectedTask.errorInfo.type}</p>
                    <p><strong>错误消息:</strong> {selectedTask.errorInfo.message}</p>
                    <p><strong>解决方案:</strong> {selectedTask.errorInfo.solution}</p>
                  </div>
                }
                type="error"
                showIcon
              />
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SpiderManagement;