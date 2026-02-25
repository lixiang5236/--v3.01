import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Input, 
  Select, 
  Tag, 
  Modal,
  Form,
  message,
  Space,
  Tooltip
} from 'antd';
import { 
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SyncOutlined
} from '@ant-design/icons';



const ZhihuAnalysisPanel = ({ isVisible, onClose }) => {
  const [questions, setQuestions] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [form] = Form.useForm();

  // 模拟知乎数据
  const mockQuestions = [
    {
      id: 'zhihu_001',
      title: '如何评价2024年政府工作报告中的民生政策？',
      author: '政务观察员',
      views: 12543,
      answers: 87,
      followers: 3421,
      createdAt: '2024-01-15',
      status: 'analyzed',
      analysisResult: {
        sentiment: 'positive',
        confidence: 0.92,
        keyPoints: ['就业保障', '医疗改革', '教育公平'],
        summary: '用户对2024年政府工作报告中的民生政策总体评价积极，特别关注就业保障和医疗改革'
      }
    },
    {
      id: 'zhihu_002',
      title: '政务服务窗口办事效率提升的实际效果如何？',
      author: '市民张先生',
      views: 8932,
      answers: 56,
      followers: 1245,
      createdAt: '2024-01-16',
      status: 'pending',
      analysisResult: null
    },
    {
      id: 'zhihu_003',
      title: '基层公务员工作压力大的原因分析',
      author: '体制内人士',
      views: 23456,
      answers: 156,
      followers: 5678,
      createdAt: '2024-01-17',
      status: 'failed',
      errorInfo: {
        type: 'auth_failed',
        message: '401 Unauthorized',
        solution: '认证失败，请检查账号凭证或登录状态',
        severity: 'high'
      }
    }
  ];

  useEffect(() => {
    setQuestions(mockQuestions);
  }, []);

  const showModal = (question = null) => {
    setEditingQuestion(question);
    if (question) {
      form.setFieldsValue(question);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      
      if (editingQuestion) {
        setQuestions(questions.map(q => 
          q.id === editingQuestion.id ? { ...q, ...values } : q
        ));
        message.success('问题更新成功');
      } else {
        const newQuestion = {
          id: `zhihu_${Date.now()}`,
          ...values,
          createdAt: new Date().toISOString().split('T')[0],
          status: 'pending',
          analysisResult: null
        };
        setQuestions([newQuestion, ...questions]);
        message.success('问题创建成功');
      }
      
      setIsModalVisible(false);
      form.resetFields();
      setEditingQuestion(null);
      
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
    setEditingQuestion(null);
  };

  const handleAnalyze = (questionId) => {
    setQuestions(questions.map(q => 
      q.id === questionId 
        ? { ...q, status: 'analyzing', analysisResult: { processing: true } }
        : q
    ));
    
    // 模拟分析过程
    setTimeout(() => {
      setQuestions(questions.map(q => {
        if (q.id === questionId) {
          return {
            ...q,
            status: 'analyzed',
            analysisResult: {
              sentiment: Math.random() > 0.5 ? 'positive' : 'neutral',
              confidence: 0.85 + Math.random() * 0.1,
              keyPoints: ['政策解读', '实施效果', '改进建议'],
              summary: '用户对相关话题的讨论显示出积极态度，重点关注政策实施效果'
            }
          };
        }
        return q;
      }));
    }, 2000);
  };

  const handleDelete = (questionId) => {
    setQuestions(questions.filter(q => q.id !== questionId));
    message.success('问题删除成功');
  };

  const getStatusTag = (status) => {
    const statusConfig = {
      pending: { color: 'default', text: '待分析', icon: <SyncOutlined spin /> },
      analyzing: { color: 'processing', text: '分析中', icon: <SyncOutlined spin /> },
      analyzed: { color: 'success', text: '已完成', icon: <EyeOutlined /> },
      failed: { color: 'error', text: '失败', icon: <DeleteOutlined /> }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return <Tag icon={config.icon} color={config.color}>{config.text}</Tag>;
  };

  const getSentimentTag = (sentiment) => {
    const sentimentConfig = {
      positive: { color: 'success', text: '正面' },
      negative: { color: 'error', text: '负面' },
      neutral: { color: 'default', text: '中性' }
    };
    
    const config = sentimentConfig[sentiment] || sentimentConfig.neutral;
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      width: '500px',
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
      }} onClick={() => onClose()}>
        <span style={{ color: '#fff', fontSize: '18px' }}>×</span>
      </div>

      <div style={{ padding: '20px', height: '100%', overflowY: 'auto' }}>
        {/* 头部 */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h2 style={{ color: '#fff', margin: 0 }}>知乎问答分析</h2>
          <Button 
            icon={<PlusOutlined />} 
            type="primary" 
            onClick={() => showModal()}
          >
            新建问题
          </Button>
        </div>

        {/* 统计卡片 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
          <Card size="small" style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#1890ff', fontSize: '20px', fontWeight: 'bold' }}>
                {questions.length}
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>总问题数</div>
            </div>
          </Card>
          <Card size="small" style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#52c41a', fontSize: '20px', fontWeight: 'bold' }}>
                {questions.filter(q => q.status === 'analyzed').length}
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>已完成</div>
            </div>
          </Card>
          <Card size="small" style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#1890ff', fontSize: '20px', fontWeight: 'bold' }}>
                {questions.filter(q => q.status === 'pending').length}
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>待分析</div>
            </div>
          </Card>
          <Card size="small" style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#ff4d4f', fontSize: '20px', fontWeight: 'bold' }}>
                {questions.filter(q => q.status === 'failed').length}
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>失败</div>
            </div>
          </Card>
        </div>

        {/* 问题列表 */}
        <Card 
          title="问题列表" 
          size="small"
          style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
          headStyle={{ color: '#fff', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}
        >
          <div style={{ maxHeight: 420, overflowY: 'auto' }}>
            {questions.map((q) => (
              <Card
                key={q.id}
                size="small"
                style={{
                  marginBottom: 8,
                  background: 'rgba(0, 0, 0, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.15)'
                }}
                bodyStyle={{ padding: 12 }}
              >
                {/* 标题 + 状态行 */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ flex: 1, paddingRight: 8 }}>
                    <div style={{ 
                      fontWeight: 'bold', 
                      color: '#fff',
                      fontSize: 13,
                      lineHeight: 1.4,
                      marginBottom: 4
                    }}>
                      {q.title}
                    </div>
                    {q.analysisResult && q.analysisResult.summary && (
                      <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 12 }}>
                        {q.analysisResult.summary}
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: 'right', minWidth: 90 }}>
                    {getStatusTag(q.status)}
                    {q.analysisResult && q.analysisResult.sentiment && (
                      <div style={{ marginTop: 4 }}>
                        {getSentimentTag(q.analysisResult.sentiment)}
                      </div>
                    )}
                  </div>
                </div>

                {/* 指标行 */}
                <div style={{ 
                  marginTop: 8, 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: 12,
                  color: 'rgba(255, 255, 255, 0.75)',
                  fontSize: 12
                }}>
                  <span>作者：{q.author}</span>
                  <span>浏览量：{q.views}</span>
                  <span>回答数：{q.answers}</span>
                  {q.followers != null && <span>关注者：{q.followers}</span>}
                  {q.createdAt && <span>创建时间：{q.createdAt}</span>}
                </div>

                {/* 操作按钮行 */}
                <div style={{ marginTop: 8, display: 'flex', justifyContent: 'flex-end' }}>
                  <Space size="small">
                    {q.status === 'pending' && (
                      <Button 
                        size="small" 
                        type="primary"
                        onClick={() => handleAnalyze(q.id)}
                      >
                        开始分析
                      </Button>
                    )}
                    <Tooltip title="预览 / 编辑">
                      <Button 
                        icon={<EyeOutlined />} 
                        size="small" 
                        onClick={() => showModal(q)}
                      />
                    </Tooltip>
                    <Tooltip title="编辑元数据">
                      <Button 
                        icon={<EditOutlined />} 
                        size="small" 
                        onClick={() => showModal(q)}
                      />
                    </Tooltip>
                    <Tooltip title="删除">
                      <Button 
                        icon={<DeleteOutlined />} 
                        size="small" 
                        danger
                        onClick={() => handleDelete(q.id)}
                      />
                    </Tooltip>
                  </Space>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>

      {/* 新建/编辑问题模态框 */}
      <Modal
        title={editingQuestion ? "编辑问题" : "新建问题"}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="问题标题"
            rules={[{ required: true, message: '请输入问题标题' }]}
          >
            <Input placeholder="请输入问题标题" />
          </Form.Item>
          
          <Form.Item
            name="author"
            label="作者"
            rules={[{ required: true, message: '请输入作者名称' }]}
          >
            <Input placeholder="请输入作者名称" />
          </Form.Item>
          
          <Form.Item
            name="views"
            label="浏览量"
            rules={[{ required: true, message: '请输入浏览量' }]}
          >
            <Input type="number" placeholder="请输入浏览量" />
          </Form.Item>
          
          <Form.Item
            name="answers"
            label="回答数"
            rules={[{ required: true, message: '请输入回答数' }]}
          >
            <Input type="number" placeholder="请输入回答数" />
          </Form.Item>
          
          <Form.Item
            name="createdAt"
            label="创建时间"
            rules={[{ required: true, message: '请输入创建时间' }]}
          >
            <Input placeholder="格式: YYYY-MM-DD" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ZhihuAnalysisPanel;