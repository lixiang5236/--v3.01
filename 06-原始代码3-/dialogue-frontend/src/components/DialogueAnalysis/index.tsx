import React, { useState, useEffect } from 'react';
import * as echarts from 'echarts';
import { CloseOutlined } from '@ant-design/icons';
import './style.css';

interface Comment {
  commentId: string;
  parentId: string | null;
  userId: string;
  userName: string;
  content: string;
  timestamp: string;
}

interface Dialogue {
  id: string;
  title: string;
  comments: Comment[];
}

interface Quad {
  targetEntity: string;
  discussionAspect: string;
  viewpointContent: string;
  sentimentPolarity: 'positive' | 'negative' | 'neutral';
  confidence: number;
}

interface AnalysisResult {
  quadList: Quad[];
  summary: {
    totalQuads: number;
    averageConfidence: number;
    topEntities: [string, number][];
    dialogMetrics: {
      participatingUsers: number;
      conversationDepth: number;
    };
  };
}

const DialogueAnalysis: React.FC = () => {
  const [sampleDialogues] = useState<Dialogue[]>([
    {
      id: 'dialog_001',
      title: '政务大厅服务评价',
      comments: [
        {
          commentId: 'c1',
          parentId: null,
          userId: 'user1',
          userName: '市民张三',
          content: '政务大厅服务态度很好，办事效率也很高，点赞！',
          timestamp: '2024-01-01 10:00:00'
        },
        {
          commentId: 'c2',
          parentId: 'c1',
          userId: 'user2',
          userName: '办事人员李四',
          content: '感谢您的认可，我们会继续努力提升服务质量。',
          timestamp: '2024-01-01 10:05:00'
        }
      ]
    },
    {
      id: 'dialog_002',
      title: '线上政务服务平台体验',
      comments: [
        {
          commentId: 'c3',
          parentId: null,
          userId: 'user3',
          userName: '市民王五',
          content: '线上平台操作复杂，经常卡顿，希望能优化一下。',
          timestamp: '2024-01-02 14:30:00'
        }
      ]
    }
  ]);

  const [selectedDialogue, setSelectedDialogue] = useState<Dialogue | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // 控制面板显示状态
  const [zhihuPanelVisible, setZhihuPanelVisible] = useState(false);
  const [spiderPanelVisible, setSpiderPanelVisible] = useState(false);
  const [samplePanelVisible, setSamplePanelVisible] = useState(false);

  useEffect(() => {
    if (sampleDialogues.length > 0) {
      setSelectedDialogue(sampleDialogues[0]);
    }
  }, []);

  const handleAnalyzeDialogue = async () => {
    if (!selectedDialogue) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3001/dialogue/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dialogId: selectedDialogue.id,
          dialogueList: selectedDialogue.comments.map(comment => ({
            commentId: comment.commentId,
            parentId: comment.parentId,
            userId: comment.userId,
            userName: comment.userName,
            content: comment.content,
            timestamp: comment.timestamp
          }))
        })
      });

      if (!response.ok) {
        throw new Error('网络请求失败');
      }

      const result = await response.json();
      
      if (result.code === '00000') {
        setAnalysisResult(result.data);
      } else {
        throw new Error(result.msg || '分析失败');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误');
    } finally {
      setIsLoading(false);
    }
  };

  const getEChartsOption = () => {
    if (!analysisResult) {
      return {
        backgroundColor: 'transparent',
        title: {
          text: '等待分析数据...',
          left: 'center',
          top: 'center',
          textStyle: {
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: 14,
            fontWeight: 'normal'
          }
        },
        xAxis: { show: false },
        yAxis: { show: false },
        series: [],
        tooltip: { show: false }
      };
    }

    const quadList = analysisResult.quadList || [];
    
    // 情感分布饼图
    const sentimentData = [
      { name: '正面', value: quadList.filter(q => q.sentimentPolarity === 'positive').length, itemStyle: { color: '#52c41a' } },
      { name: '负面', value: quadList.filter(q => q.sentimentPolarity === 'negative').length, itemStyle: { color: '#ff4d4f' } },
      { name: '中性', value: quadList.filter(q => q.sentimentPolarity === 'neutral').length, itemStyle: { color: '#faad14' } }
    ].filter(item => item.value > 0);

    // 实体分布数据
    const entityData = analysisResult.summary.topEntities.slice(0, 5).map(([entity, count]) => ({
      name: entity.length > 12 ? entity.substring(0, 12) + '...' : entity,
      value: count
    }));

    return {
      backgroundColor: 'transparent',
      title: {
        text: '对话分析概览',
        left: 'center',
        textStyle: {
          color: '#fff',
          fontSize: 16,
          fontWeight: 'bold'
        }
      },
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        textStyle: { color: '#fff' }
      },
      legend: {
        show: true,
        top: '10%',
        textStyle: { color: '#fff', fontSize: 12 }
      },
      series: [
        {
          name: '情感分布',
          type: 'pie',
          radius: ['30%', '50%'],
          center: ['25%', '60%'],
          data: sentimentData,
          label: {
            color: '#fff',
            fontSize: 11,
            formatter: '{b}\n{d}%'
          }
        },
        {
          name: '实体分布',
          type: 'bar',
          xAxisIndex: 0,
          yAxisIndex: 0,
          data: entityData,
          itemStyle: { color: '#1890ff' }
        }
      ],
      xAxis: {
        type: 'category',
        data: entityData.map(item => item.name),
        position: 'bottom',
        axisLabel: { 
          color: '#fff', 
          fontSize: 10,
          rotate: 20
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#fff', fontSize: 10 }
      },
      grid: [
        { left: '55%', right: '5%', top: '30%', bottom: '15%' }
      ]
    };
  };

  const renderQuadDetails = () => {
    if (!analysisResult) return null;

    const quadList = analysisResult.quadList || [];

    return (
      <div>
        {quadList.slice(0, 6).map((quad, index) => (
          <div key={index} className="quad-item">
            <div className="quad-header">
              {quad.targetEntity} - {quad.discussionAspect}
            </div>
            <div className="quad-content">
              "{quad.viewpointContent}"
            </div>
            <div className={`quad-sentiment ${quad.sentimentPolarity}`}>
              情感: {quad.sentimentPolarity} | 置信度: {(quad.confidence * 100).toFixed(1)}%
            </div>
          </div>
        ))}
        {quadList.length > 6 && (
          <div className="quad-summary">
            显示前6个，共{quadList.length}个四元组
          </div>
        )}
        {quadList.length === 0 && (
          <div className="quad-empty">
            暂无四元组数据
          </div>
        )}
      </div>
    );
  };

  const renderDialogueTree = () => {
    if (!selectedDialogue || !analysisResult) return null;

    interface TreeNode {
      commentId: string;
      parentId: string | null;
      userId: string;
      userName: string;
      content: string;
      timestamp: string;
      children?: TreeNode[];
    }

    const buildTree = (comments: Comment[], parentId: string | null = null): TreeNode[] => {
      return comments
        .filter(comment => comment.parentId === parentId)
        .map(comment => ({
          ...comment,
          children: buildTree(comments, comment.commentId)
        }));
    };

    const treeData = buildTree(selectedDialogue.comments);

    const renderComment = (comment: TreeNode, level = 0) => (
      <div key={comment.commentId} className="comment-node" style={{ marginLeft: `${level * 15}px` }}>
        <div className="comment-user">{comment.userName}</div>
        <div className="comment-content">{comment.content}</div>
        <div className="comment-time">{comment.timestamp}</div>
        {comment.children && comment.children.map(child => renderComment(child, level + 1))}
      </div>
    );

    return (
      <div>
        {treeData.map(comment => renderComment(comment))}
      </div>
    );
  };

  useEffect(() => {
    const chartDom = document.getElementById('analysis-chart');
    if (chartDom) {
      const myChart = echarts.init(chartDom);
      myChart.setOption(getEChartsOption());
      
      const handleResize = () => myChart.resize();
      window.addEventListener('resize', handleResize);
      
      return () => {
        window.removeEventListener('resize', handleResize);
        myChart.dispose();
      };
    }
  }, [analysisResult]);

  return (
    <div className="dialogue-analysis-container">
      {/* 左侧面板 */}
      <div className="left-panel">
        <h3>对话分析</h3>
        
        {/* 对话选择 */}
        <div className="dialogue-selector">
          <h4>选择对话样本:</h4>
          {sampleDialogues.map(dialogue => (
            <div 
              key={dialogue.id}
              onClick={() => setSelectedDialogue(dialogue)}
              className={`dialogue-item ${selectedDialogue?.id === dialogue.id ? 'selected' : ''}`}
            >
              <div className="dialogue-title">{dialogue.title}</div>
              <div className="dialogue-stats">{dialogue.comments.length}条评论</div>
            </div>
          ))}
        </div>

        {/* 分析按钮 */}
        <button
          onClick={handleAnalyzeDialogue}
          disabled={!selectedDialogue || isLoading}
          className="analyze-button"
        >
          {isLoading ? '分析中...' : '开始分析'}
        </button>

        {/* 统计信息 */}
        {analysisResult && (
          <div className="analysis-stats">
            <h4>分析结果:</h4>
            <div className="stats-content">
              <div>四元组: {analysisResult.summary.totalQuads}个</div>
              <div>用户数: {analysisResult.summary.dialogMetrics.participatingUsers}人</div>
              <div>对话深度: {analysisResult.summary.dialogMetrics.conversationDepth}层</div>
              <div>平均置信度: {(analysisResult.summary.averageConfidence * 100).toFixed(1)}%</div>
            </div>
          </div>
        )}

        {/* 错误显示 */}
        {error && (
          <div className="error-message">
            错误: {error}
          </div>
        )}

        {/* 功能面板切换按钮 */}
        <div className="panel-switcher">
          <button
            onClick={() => setZhihuPanelVisible(true)}
            className="panel-button zhihu"
          >
            知乎问答分析
          </button>
          
          <button
            onClick={() => setSpiderPanelVisible(true)}
            className="panel-button spider"
          >
            爬虫任务管理
          </button>
          
          <button
            onClick={() => setSamplePanelVisible(true)}
            className="panel-button sample"
          >
            对话样本管理
          </button>
        </div>
      </div>

      {/* 主要可视化区域 */}
      <div className="main-content">
        <div className="visualization-area">
          {/* 图表区域 */}
          <div className="chart-container">
            <div id="analysis-chart" style={{ width: '100%', height: '100%' }}></div>
          </div>

          {/* 分隔线 */}
          <div className="divider"></div>

          {/* 详情区域 */}
          <div className="details-container">
            {/* 四元组详情 */}
            <div className="quad-details">
              <h4>四元组详情</h4>
              {analysisResult ? renderQuadDetails() : (
                <div className="placeholder-text">
                  请先进行分析查看详情
                </div>
              )}
            </div>
            
            {/* 对话结构 */}
            <div className="dialogue-structure">
              <h4>对话结构</h4>
              {selectedDialogue ? renderDialogueTree() : (
                <div className="placeholder-text">
                  请选择对话样本查看结构
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 右侧知乎分析面板 */}
      {zhihuPanelVisible && (
        <div className="right-panel">
          <div className="panel-header">
            <h2>知乎问答分析</h2>
            <button 
              onClick={() => setZhihuPanelVisible(false)}
              className="close-button"
            >
              ×
            </button>
          </div>
          <div className="panel-content">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">12</div>
                <div className="stat-label">总问题数</div>
              </div>
              <div className="stat-card">
                <div className="stat-value success">8</div>
                <div className="stat-label">已完成</div>
              </div>
              <div className="stat-card">
                <div className="stat-value info">3</div>
                <div className="stat-label">待分析</div>
              </div>
              <div className="stat-card">
                <div className="stat-value danger">1</div>
                <div className="stat-label">失败</div>
              </div>
            </div>
            
            <div className="question-list">
              <h3>问题列表</h3>
              <div className="question-items">
                {[
                  {
                    id: 'zhihu_001',
                    title: '如何评价2024年政府工作报告中的民生政策？',
                    author: '政务观察员',
                    views: 12543,
                    answers: 87,
                    status: 'analyzed',
                    sentiment: 'positive',
                    confidence: 0.92
                  }
                ].map((question, index) => (
                  <div key={index} className={`question-item status-${question.status}`}>
                    <div className="question-header">
                      <div>
                        <div className="question-title">{question.title}</div>
                        <div className="question-meta">
                          作者: {question.author} | 浏览: {question.views} | 回答: {question.answers}
                        </div>
                      </div>
                      <div className="question-actions">
                        {question.status === 'pending' && (
                          <button className="action-button primary">分析</button>
                        )}
                        <button className="action-button secondary">预览</button>
                      </div>
                    </div>
                    
                    {question.status === 'analyzed' && (
                      <div className="analysis-result">
                        <div className="result-metrics">
                          <span>情感: 正面</span>
                          <span>置信度: 92%</span>
                        </div>
                        <div className="result-summary">
                          用户对2024年政府工作报告中的民生政策总体评价积极，特别关注就业保障和医疗改革
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 爬虫任务管理面板 */}
      {spiderPanelVisible && (
        <div className="right-panel">
          <div className="panel-header">
            <h2>爬虫任务管理</h2>
            <button 
              onClick={() => setSpiderPanelVisible(false)}
              className="close-button"
            >
              <CloseOutlined />
            </button>
          </div>
          <div className="panel-content">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">8</div>
                <div className="stat-label">总任务数</div>
              </div>
              <div className="stat-card">
                <div className="stat-value success">5</div>
                <div className="stat-label">运行中</div>
              </div>
              <div className="stat-card">
                <div className="stat-value info">2</div>
                <div className="stat-label">待启动</div>
              </div>
              <div className="stat-card">
                <div className="stat-value danger">1</div>
                <div className="stat-label">已停止</div>
              </div>
            </div>
            
            <div className="spider-task-list">
              <h3>任务列表</h3>
              <div className="task-items">
                {[
                  {
                    id: 'spider_001',
                    name: '知乎政务问答爬取',
                    status: 'running',
                    progress: 75,
                    lastRun: '2024-01-15 14:30:00'
                  }
                ].map((task, index) => (
                  <div key={index} className={`task-item status-${task.status}`}>
                    <div className="task-header">
                      <div>
                        <div className="task-name">{task.name}</div>
                        <div className="task-meta">
                          最后运行: {task.lastRun}
                        </div>
                      </div>
                      <div className="task-actions">
                        {task.status === 'stopped' && (
                          <button className="action-button primary">启动</button>
                        )}
                        {task.status === 'running' && (
                          <button className="action-button warning">暂停</button>
                        )}
                        <button className="action-button secondary">详情</button>
                      </div>
                    </div>
                    
                    <div className="task-progress">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                      <span>{task.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 对话样本管理面板 */}
      {samplePanelVisible && (
        <div className="right-panel">
          <div className="panel-header">
            <h2>对话样本管理</h2>
            <button 
              onClick={() => setSamplePanelVisible(false)}
              className="close-button"
            >
              <CloseOutlined />
            </button>
          </div>
          <div className="panel-content">
            <div className="sample-management">
              <div className="sample-stats">
                <div className="stat-card">
                  <div className="stat-value">24</div>
                  <div className="stat-label">总样本数</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value success">18</div>
                  <div className="stat-label">已标注</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value info">6</div>
                  <div className="stat-label">待处理</div>
                </div>
              </div>
              
              <div className="sample-list">
                <h3>样本列表</h3>
                <div className="sample-items">
                  {sampleDialogues.map((dialogue, index) => (
                    <div key={index} className="sample-item">
                      <div className="sample-header">
                        <div>
                          <div className="sample-title">{dialogue.title}</div>
                          <div className="sample-meta">
                            {dialogue.comments.length}条评论 | ID: {dialogue.id}
                          </div>
                        </div>
                        <div className="sample-actions">
                          <button className="action-button primary">编辑</button>
                          <button className="action-button secondary">预览</button>
                        </div>
                      </div>
                      <div className="sample-preview">
                        {dialogue.comments.slice(0, 2).map((comment, idx) => (
                          <div key={idx} className="preview-comment">
                            <span className="user-tag">{comment.userName}:</span>
                            {comment.content.substring(0, 50)}...
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DialogueAnalysis;