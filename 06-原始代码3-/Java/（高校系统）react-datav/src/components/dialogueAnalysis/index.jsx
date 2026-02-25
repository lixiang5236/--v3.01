import React, { PureComponent } from 'react';
import { Box } from "./style";
import { connect } from 'dva';
import { CloseOutlined } from '@ant-design/icons';
import EChartsGraph from '../controlPage/EChartsGraph';
import ZhihuAnalysisPanel from '../ZhihuAnalysis';

class DialogueAnalysis extends PureComponent {
  state = {
    // 对话数据分析状态
    isLoading: false,
    error: null,
    // 分析结果显示
    analysisResult: null,
    // 模拟对话数据 - 扩展样本（增加对话深度差异化）
    sampleDialogues: [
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
          }
        ]
      },
      {
        id: 'dialog_002',
        title: '线上政务服务平台体验讨论',
        comments: [
          {
            commentId: 'c2_1',
            parentId: null,
            userId: 'user2',
            userName: '市民李四',
            content: '最近使用政务APP办理业务，界面设计还不错，但有些功能找不到。',
            timestamp: '2024-01-02 09:30:00'
          },
          {
            commentId: 'c2_2',
            parentId: 'c2_1',
            userId: 'service_rep',
            userName: '客服小王',
            content: '感谢您的反馈，我们正在优化功能导航，您可以通过首页的"常用服务"快速找到所需功能。',
            timestamp: '2024-01-02 10:15:00'
          },
          {
            commentId: 'c2_3',
            parentId: 'c2_2',
            userId: 'user2',
            userName: '市民李四',
            content: '谢谢回复，确实比以前好找了。不过提交材料时总是提示格式不对，比较困扰。',
            timestamp: '2024-01-02 11:30:00'
          }
        ]
      },
      {
        id: 'dialog_003',
        title: '政务服务窗口办事效率深入讨论',
        comments: [
          {
            commentId: 'c3_1',
            parentId: null,
            userId: 'business_owner',
            userName: '企业负责人',
            content: '办理营业执照变更手续，跑了三个部门，每个部门都要重复提交相同材料，效率太低了。',
            timestamp: '2024-01-03 14:20:00'
          },
          {
            commentId: 'c3_2',
            parentId: 'c3_1',
            userId: 'window_staff',
            userName: '窗口工作人员',
            content: '理解您的困扰，这是我们的工作流程确实需要改进。目前我们正在推进"一窗受理"改革。',
            timestamp: '2024-01-03 14:35:00'
          },
          {
            commentId: 'c3_3',
            parentId: 'c3_2',
            userId: 'business_owner',
            userName: '企业负责人',
            content: '什么时候能完全实现？我们企业等着办理相关手续开展新业务。',
            timestamp: '2024-01-03 14:50:00'
          },
          {
            commentId: 'c3_4',
            parentId: 'c3_3',
            userId: 'department_head',
            userName: '部门主管',
            content: '预计下个月底前完成系统对接，届时您只需在一个窗口提交一次材料即可。',
            timestamp: '2024-01-03 15:10:00'
          }
        ]
      },
      {
        id: 'dialog_004',
        title: '基层公务员工作压力与激励机制探讨',
        comments: [
          {
            commentId: 'c4_1',
            parentId: null,
            userId: 'grassroots_worker',
            userName: '街道办小刘',
            content: '作为一名基层公务员，深感工作压力山大。每天要处理各种突发事件，还要应对上级检查考核。',
            timestamp: '2024-01-04 16:45:00'
          },
          {
            commentId: 'c4_2',
            parentId: 'c4_1',
            userId: 'colleague_zhang',
            userName: '同事老张',
            content: '同感！特别是疫情防控期间，几乎没休息过。希望领导能多关心一下我们的身心健康。',
            timestamp: '2024-01-04 17:10:00'
          },
          {
            commentId: 'c4_3',
            parentId: 'c4_2',
            userId: 'hr_manager',
            userName: '人事科王科长',
            content: '大家的辛苦我们都看在眼里。今年我们会推出新的激励政策，包括绩效奖金和职业发展通道。',
            timestamp: '2024-01-04 17:30:00'
          },
          {
            commentId: 'c4_4',
            parentId: 'c4_3',
            userId: 'grassroots_worker',
            userName: '街道办小刘',
            content: '太好了！除了物质激励，我们也希望能有更多培训学习的机会，提升专业能力。',
            timestamp: '2024-01-04 17:45:00'
          },
          {
            commentId: 'c4_5',
            parentId: 'c4_4',
            userId: 'training_center',
            userName: '培训中心李主任',
            content: '下季度我们将开设数字化治理、应急管理等专题培训班，欢迎大家报名参加。',
            timestamp: '2024-01-04 18:00:00'
          }
        ]
      }
    ],
    selectedDialogue: null,
    // 新增状态：控制右侧面板显示
    zhihuPanelVisible: false,
    spiderPanelVisible: false,
    samplePanelVisible: false
  };

  componentDidMount() {
    // 初始化时选择第一个样本数据
    if (this.state.sampleDialogues.length > 0) {
      this.handleSelectDialogue(this.state.sampleDialogues[0]);
    }
  }

  // 选择对话数据
  handleSelectDialogue = (dialogue) => {
    this.setState({ selectedDialogue: dialogue });
  };

  // 执行对话分析
  handleAnalyzeDialogue = async () => {
    const { selectedDialogue } = this.state;
    if (!selectedDialogue) return;

    this.setState({ isLoading: true, error: null, analysisResult: null }); // 重置分析结果

    try {
      // 模拟分析结果（临时解决方案）- 根据不同对话生成不同结果
      setTimeout(() => {
        // 根据对话ID生成不同的分析结果
        let mockQuadList = [];
        let mockSummary = {};
        
        switch(selectedDialogue.id) {
          case 'dialog_001': // 政务大厅服务评价
            mockQuadList = [
              {
                targetEntity: '政务大厅',
                discussionAspect: '服务态度',
                viewpointContent: '服务态度很好，办事效率也很高',
                sentimentPolarity: 'positive',
                confidence: 0.92
              },
              {
                targetEntity: '政务服务',
                discussionAspect: '办事效率',
                viewpointContent: '办事效率很高，值得点赞',
                sentimentPolarity: 'positive',
                confidence: 0.88
              }
            ];
            mockSummary = {
              totalQuads: 2,
              averageConfidence: 0.90,
              topEntities: [['政务大厅', 1], ['政务服务', 1]],
              dialogMetrics: {
                participatingUsers: 1,
                conversationDepth: 1
              }
            };
            break;
            
          case 'dialog_002': // 线上政务服务平台体验讨论
            mockQuadList = [
              {
                targetEntity: '政务APP',
                discussionAspect: '界面设计',
                viewpointContent: '界面设计还不错，但有些功能找不到',
                sentimentPolarity: 'neutral',
                confidence: 0.85
              },
              {
                targetEntity: '线上平台',
                discussionAspect: '功能导航',
                viewpointContent: '功能导航需要优化，建议通过首页常用服务快速找到功能',
                sentimentPolarity: 'neutral',
                confidence: 0.82
              },
              {
                targetEntity: '材料提交',
                discussionAspect: '格式要求',
                viewpointContent: '提交材料时总是提示格式不对，比较困扰',
                sentimentPolarity: 'negative',
                confidence: 0.78
              }
            ];
            mockSummary = {
              totalQuads: 3,
              averageConfidence: 0.817,
              topEntities: [['政务APP', 1], ['线上平台', 1], ['材料提交', 1]],
              dialogMetrics: {
                participatingUsers: 2,
                conversationDepth: 2
              }
            };
            break;
            
          case 'dialog_003': // 政务服务窗口办事效率深入讨论
            mockQuadList = [
              {
                targetEntity: '营业执照变更',
                discussionAspect: '办理流程',
                viewpointContent: '跑了三个部门，每个部门都要重复提交相同材料，效率太低',
                sentimentPolarity: 'negative',
                confidence: 0.89
              },
              {
                targetEntity: '一窗受理',
                discussionAspect: '改革进展',
                viewpointContent: '正在推进一窗受理改革，预计下月完成系统对接',
                sentimentPolarity: 'positive',
                confidence: 0.84
              },
              {
                targetEntity: '材料提交',
                discussionAspect: '重复提交',
                viewpointContent: '只需在一个窗口提交一次材料即可',
                sentimentPolarity: 'positive',
                confidence: 0.86
              }
            ];
            mockSummary = {
              totalQuads: 3,
              averageConfidence: 0.863,
              topEntities: [['营业执照变更', 1], ['一窗受理', 1], ['材料提交', 1]],
              dialogMetrics: {
                participatingUsers: 3,
                conversationDepth: 3
              }
            };
            break;
            
          case 'dialog_004': // 基层公务员工作压力与激励机制探讨
          default:
            mockQuadList = [
              {
                targetEntity: '基层公务员',
                discussionAspect: '工作压力',
                viewpointContent: '工作压力山大，每天要处理各种突发事件，还要应对上级检查考核',
                sentimentPolarity: 'negative',
                confidence: 0.91
              },
              {
                targetEntity: '激励机制',
                discussionAspect: '绩效奖金',
                viewpointContent: '今年会推出新的激励政策，包括绩效奖金和职业发展通道',
                sentimentPolarity: 'positive',
                confidence: 0.87
              },
              {
                targetEntity: '培训机会',
                discussionAspect: '专业能力',
                viewpointContent: '希望能有更多培训学习的机会，提升专业能力',
                sentimentPolarity: 'positive',
                confidence: 0.83
              },
              {
                targetEntity: '身心健康',
                discussionAspect: '关怀措施',
                viewpointContent: '希望领导能多关心一下我们的身心健康',
                sentimentPolarity: 'neutral',
                confidence: 0.80
              }
            ];
            mockSummary = {
              totalQuads: 4,
              averageConfidence: 0.853,
              topEntities: [['基层公务员', 1], ['激励机制', 1], ['培训机会', 1], ['身心健康', 1]],
              dialogMetrics: {
                participatingUsers: 4,
                conversationDepth: 4
              }
            };
            break;
        }
        
        const mockResult = {
          code: '00000',
          data: {
            quadList: mockQuadList,
            summary: mockSummary
          }
        };
        
        this.setState({
          analysisResult: mockResult.data,
          isLoading: false
        });
      }, 1500);
    } catch (error) {
      console.error('分析出错:', error);
      this.setState({
        error: error.message,
        isLoading: false
      });
    }
  };

  // 获取ECharts配置选项 - 优化的可视化
  getEChartsOption = () => {
    const { analysisResult } = this.state;
    
    if (!analysisResult) {
      return {
        backgroundColor: 'transparent',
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

  // 渲染四元组详情列表 - 优化字体大小
  renderQuadDetails = () => {
    const { analysisResult } = this.state;
    if (!analysisResult) return null;

    const quadList = analysisResult.quadList || [];

    return (
      <div>
        {quadList.slice(0, 6).map((quad, index) => (
          <div key={index} style={{
            padding: '8px',
            marginBottom: '6px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '4px',
            fontSize: '13px'
          }}>
            <div style={{ 
              color: '#1890ff', 
              fontWeight: 'bold',
              marginBottom: '4px',
              fontSize: '12px'
            }}>
              {quad.targetEntity} - {quad.discussionAspect}
            </div>
            <div style={{ 
              color: '#fff', 
              margin: '4px 0',
              lineHeight: '1.3',
              fontSize: '12px'
            }}>
              "{quad.viewpointContent}"
            </div>
            <div style={{ 
              color: quad.sentimentPolarity === 'positive' ? '#52c41a' : 
                     quad.sentimentPolarity === 'negative' ? '#ff4d4f' : '#faad14',
              fontSize: '11px',
              fontWeight: '500'
            }}>
              情感: {quad.sentimentPolarity} | 置信度: {(quad.confidence * 100).toFixed(1)}%
            </div>
          </div>
        ))}
        {quadList.length > 6 && (
          <div style={{ 
            color: 'rgba(255, 255, 255, 0.8)', 
            fontSize: '12px', 
            textAlign: 'center',
            fontWeight: '500'
          }}>
            显示前6个，共{quadList.length}个四元组
          </div>
        )}
        {quadList.length === 0 && (
          <div style={{ 
            color: 'rgba(255, 255, 255, 0.8)', 
            fontSize: '12px', 
            textAlign: 'center',
            padding: '15px',
            fontWeight: '500'
          }}>
            暂无四元组数据
          </div>
        )}
      </div>
    );
  };

  // 渲染对话树结构 - 优化字体大小
  renderDialogueTree = () => {
    const { selectedDialogue, analysisResult } = this.state;
    if (!selectedDialogue || !analysisResult) return null;

    const buildTree = (comments, parentId = null) => {
      return comments
        .filter(comment => comment.parentId === parentId)
        .map(comment => ({
          ...comment,
          children: buildTree(comments, comment.commentId)
        }));
    };

    const treeData = buildTree(selectedDialogue.comments);

    const renderComment = (comment, level = 0) => (
      <div key={comment.commentId} style={{
        marginLeft: `${level * 15}px`,
        marginBottom: '8px',
        padding: '8px',
        background: level === 0 ? 'rgba(24, 144, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
        borderRadius: '4px',
        borderLeft: `2px solid ${level === 0 ? '#1890ff' : '#722ed1'}`
      }}>
        <div style={{ 
          color: '#fff', 
          fontWeight: 'bold',
          fontSize: '12px',
          marginBottom: '3px'
        }}>
          {comment.userName}
        </div>
        <div style={{ 
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '13px',
          lineHeight: '1.3',
          marginBottom: '3px'
        }}>
          {comment.content}
        </div>
        <div style={{ 
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: '11px',
          fontStyle: 'italic'
        }}>
          {comment.timestamp}
        </div>
        {comment.children && comment.children.map(child => renderComment(child, level + 1))}
      </div>
    );

    return (
      <div>
        {treeData.map(comment => renderComment(comment))}
      </div>
    );
  };

  render() {
    const { 
      sampleDialogues, 
      selectedDialogue, 
      analysisResult, 
      isLoading, 
      error,
      zhihuPanelVisible,
      spiderPanelVisible,
      samplePanelVisible
    } = this.state;

    // 顶部状态栏内容
    let statusText = '请选择对话样本后点击“开始分析”';
    let statusColor = '#faad14';

    if (!selectedDialogue) {
      statusText = '未选择对话样本';
      statusColor = '#faad14';
    } else if (isLoading) {
      statusText = '正在分析当前对话...';
      statusColor = '#1890ff';
    } else if (error) {
      statusText = `分析失败：${error}`;
      statusColor = '#ff4d4f';
    } else if (analysisResult) {
      statusText = '分析完成';
      statusColor = '#52c41a';
    } else {
      statusText = '已选择样本，等待分析';
      statusColor = '#d9d9d9';
    }

    return (
      <Box>
        {/* 顶部右侧分析状态提示框（当右侧大面板未打开时显示） */}
        {(!zhihuPanelVisible && !spiderPanelVisible && !samplePanelVisible) && (
          <div className="overlay-box">
            <div style={{ 
              color: '#fff', 
              fontSize: '13px', 
              fontWeight: 'bold',
              marginBottom: '4px'
            }}>
              对话分析状态
            </div>
            <div style={{ 
              color: statusColor, 
              fontSize: '12px',
              marginBottom: '6px'
            }}>
              {statusText}
            </div>
            {selectedDialogue && (
              <div style={{ 
                color: 'rgba(255, 255, 255, 0.8)', 
                fontSize: '11px',
                lineHeight: '1.4'
              }}>
                当前样本：{selectedDialogue.title}（{selectedDialogue.comments.length}条评论）
              </div>
            )}
          </div>
        )}

        {/* 左侧面板 - 对话选择和控制 */}
        <div style={{
          position: 'absolute',
          left: '20px',
          top: '80px',
          width: '280px',
          height: 'calc(100% - 100px)',
          background: 'rgba(0, 0, 0, 0.2)',
          borderRadius: '8px',
          padding: '12px',
          backdropFilter: 'blur(10px)',
          zIndex: 10,
          overflowY: 'auto'
        }}>
          <h3 style={{ color: '#fff', marginBottom: '12px', fontSize: '16px' }}>对话分析</h3>
          
          {/* 对话选择 */}
          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ color: '#fff', fontSize: '12px', marginBottom: '8px' }}>选择对话样本:</h4>
            {sampleDialogues.map(dialogue => (
              <div 
                key={dialogue.id}
                onClick={() => this.handleSelectDialogue(dialogue)}
                style={{
                  padding: '8px',
                  margin: '4px 0',
                  background: (selectedDialogue && selectedDialogue.id === dialogue.id) 
                    ? 'rgba(24, 144, 255, 0.3)' 
                    : 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  border: (selectedDialogue && selectedDialogue.id === dialogue.id) 
                    ? '1px solid #1890ff' 
                    : '1px solid transparent',
                  transition: 'all 0.3s'
                }}
              >
                <div style={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}>
                  {dialogue.title}
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '10px' }}>
                  {dialogue.comments.length}条评论
                </div>
              </div>
            ))}
          </div>

          {/* 分析按钮 */}
          <button
            onClick={this.handleAnalyzeDialogue}
            disabled={(!selectedDialogue || isLoading)}
            style={{
              padding: '10px',
              margin: '4px 0',
              width: '100%',
              border: 'none',
              borderRadius: '4px',
              cursor: (selectedDialogue && !isLoading) ? 'pointer' : 'not-allowed',
              backgroundColor: (selectedDialogue && !isLoading) ? '#1890ff' : 'rgba(255, 255, 255, 0.1)',
              color: (selectedDialogue && !isLoading) ? '#fff' : 'rgba(255, 255, 255, 0.5)',
              transition: 'all 0.3s',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
          >
            {isLoading ? '分析中...' : '开始分析'}
          </button>

          {/* 统计信息 */}
          {analysisResult && (
            <div style={{ marginTop: '15px' }}>
              <h4 style={{ color: '#fff', fontSize: '12px', marginBottom: '8px' }}>分析结果:</h4>
              <div style={{ 
                color: 'rgba(255, 255, 255, 0.8)', 
                fontSize: '11px',
                lineHeight: '1.4'
              }}>
                <div>四元组: {analysisResult.summary.totalQuads}个</div>
                <div>用户数: {analysisResult.summary.dialogMetrics.participatingUsers}人</div>
                <div>对话深度: {analysisResult.summary.dialogMetrics.conversationDepth}层</div>
                <div>平均置信度: {(analysisResult.summary.averageConfidence * 100).toFixed(1)}%</div>
              </div>
            </div>
          )}

          {/* 错误显示 */}
          {error && (
            <div style={{
              marginTop: '12px',
              padding: '8px',
              background: 'rgba(255, 0, 0, 0.2)',
              borderRadius: '4px',
              color: '#ff6b6b',
              fontSize: '11px'
            }}>
              错误: {error}
            </div>
          )}

          {/* 右侧面板切换按钮 */}
          <div style={{ marginTop: '20px' }}>
            <button
              onClick={() => {
                this.setState({ 
                  zhihuPanelVisible: true,
                  spiderPanelVisible: false,
                  samplePanelVisible: false
                });
              }}
              style={{
                width: '100%',
                padding: '10px',
                margin: '4px 0',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: '#722ed1',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 'bold'
              }}
            >
              知乎问答分析
            </button>
            
            <button
              onClick={() => {
                this.setState({ 
                  spiderPanelVisible: true,
                  zhihuPanelVisible: false,
                  samplePanelVisible: false
                });
              }}
              style={{
                width: '100%',
                padding: '10px',
                margin: '4px 0',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: '#52c41a',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 'bold'
              }}
            >
              爬虫任务管理
            </button>
            
            <button
              onClick={() => {
                this.setState({ 
                  samplePanelVisible: true,
                  zhihuPanelVisible: false,
                  spiderPanelVisible: false
                });
              }}
              style={{
                width: '100%',
                padding: '10px',
                margin: '4px 0',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: '#fa8c16',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 'bold'
              }}
            >
              对话样本管理
            </button>
          </div>
        </div>

        {/* 右侧知乎问答分析面板（使用独立组件） */}
        <ZhihuAnalysisPanel
          isVisible={zhihuPanelVisible}
          onClose={() => this.setState({ zhihuPanelVisible: false })}
        />

        {/* 右侧爬虫任务管理面板 */}
        {this.state.spiderPanelVisible && this.renderSpiderPanel()}

        {/* 右侧对话样本管理面板 */}
        {this.state.samplePanelVisible && this.renderSamplePanel()}

        {/* 主要可视化区域 - 居中布局 */}
        <div style={{
          position: 'absolute',
          top: '60px',
          left: '320px',
          right: '520px',
          height: 'calc(100% - 80px)',
          zIndex: 1
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.2)',
            borderRadius: '8px',
            padding: '12px',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}>
            {/* 图表区域（仅在有分析结果时展示，避免空白占位） */}
            {analysisResult && (
              <div style={{
                height: '220px',
                background: 'rgba(0, 0, 0, 0.15)',
                borderRadius: '6px',
                padding: '10px'
              }}>
                <EChartsGraph 
                  option={this.getEChartsOption()}
                />
              </div>
            )}

            {/* 分隔线 */}
            {analysisResult && (
              <div style={{
                height: '1px',
                background: 'rgba(255, 255, 255, 0.1)'
              }}></div>
            )}

            {/* 详情区域 */}
            <div style={{
              flex: '1',
              display: 'flex',
              gap: '10px',
              minHeight: '0'
            }}>
              {/* 四元组详情 */}
              <div style={{ 
                flex: '1',
                background: 'rgba(0, 0, 0, 0.15)',
                borderRadius: '6px',
                padding: '10px',
                overflowY: 'auto'
              }}>
                <h4 style={{ 
                  color: '#fff', 
                  fontSize: '14px', 
                  marginBottom: '8px',
                  marginTop: '0'
                }}>四元组详情</h4>
                {analysisResult ? this.renderQuadDetails() : (
                  <div style={{ 
                    color: 'rgba(255, 255, 255, 0.6)', 
                    fontSize: '12px',
                    textAlign: 'center',
                    paddingTop: '30px'
                  }}>
                    请先进行分析查看详情
                  </div>
                )}
              </div>
              
              {/* 对话结构 */}
              <div style={{ 
                flex: '1',
                background: 'rgba(0, 0, 0, 0.15)',
                borderRadius: '6px',
                padding: '10px',
                overflowY: 'auto'
              }}>
                <h4 style={{ 
                  color: '#fff', 
                  fontSize: '14px', 
                  marginBottom: '8px',
                  marginTop: '0'
                }}>对话结构</h4>
                {selectedDialogue ? this.renderDialogueTree() : (
                  <div style={{ 
                    color: 'rgba(255, 255, 255, 0.6)', 
                    fontSize: '12px',
                    textAlign: 'center',
                    paddingTop: '30px'
                  }}>
                    请选择对话样本查看结构
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Box>
    );
  }

  // 爬虫任务管理面板渲染方法
  renderSpiderPanel = () => {
    return (
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '500px',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.9)',
        zIndex: 1000,
        transition: 'width 0.3s ease',
        boxShadow: '-2px 0 8px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h2 style={{ color: '#fff', margin: 0 }}>爬虫任务管理</h2>
          <button 
            onClick={() => this.setState({ spiderPanelVisible: false })}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            <CloseOutlined />
          </button>
        </div>
        <div style={{ padding: '20px', height: 'calc(100% - 60px)', overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
            {['总任务数', '运行中', '待启动', '已停止'].map((label, index) => (
              <div key={index} style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '12px', borderRadius: '6px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ color: ['#1890ff', '#52c41a', '#1890ff', '#ff4d4f'][index], fontSize: '20px', fontWeight: 'bold' }}>
                    {index === 0 ? '8' : index === 1 ? '5' : index === 2 ? '2' : '1'}
                  </div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>{label}</div>
                </div>
              </div>
            ))}
          </div>
          <h3 style={{ color: '#fff', marginBottom: '12px' }}>任务列表</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {[
              { id: 'spider_001', name: '知乎政务问答爬取', status: 'running', progress: 75, lastRun: '2024-01-15 14:30:00' },
              { id: 'spider_002', name: '政府工作报告政策分析', status: 'pending', progress: 0, lastRun: '2024-01-14 09:00:00' }
            ].map((task, index) => (
              <div key={index} style={{
                padding: '12px',
                marginBottom: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '4px',
                borderLeft: `3px solid ${task.status === 'running' ? '#52c41a' : task.status === 'pending' ? '#1890ff' : '#ff4d4f'}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 'bold', color: '#fff' }}>{task.name}</div>
                    <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px', marginTop: '4px' }}>
                      最后运行: {task.lastRun}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {task.status === 'pending' && (
                      <button style={{ padding: '4px 8px', background: '#1890ff', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '11px', cursor: 'pointer' }} onClick={() => this.handleStartSpider(task)}>启动</button>
                    )}
                    {task.status === 'running' && (
                      <button style={{ padding: '4px 8px', background: '#faad14', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '11px', cursor: 'pointer' }} onClick={() => this.handlePauseSpider(task)}>暂停</button>
                    )}
                    <button style={{ padding: '4px 8px', background: 'rgba(255, 255, 255, 0.1)', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '11px', cursor: 'pointer' }} onClick={() => this.handleSpiderDetail(task)}>详情</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };



  // 对话样本管理面板渲染方法
  renderSamplePanel = () => {
    return (
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '500px',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.9)',
        zIndex: 1000,
        transition: 'width 0.3s ease',
        boxShadow: '-2px 0 8px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h2 style={{ color: '#fff', margin: 0 }}>对话样本管理</h2>
          <button 
            onClick={() => this.setState({ samplePanelVisible: false })}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            <CloseOutlined />
          </button>
        </div>
        <div style={{ padding: '20px', height: 'calc(100% - 60px)', overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
            {['总样本数', '已标注', '待处理'].map((label, index) => (
              <div key={index} style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '12px', borderRadius: '6px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ color: ['#1890ff', '#52c41a', '#1890ff'][index], fontSize: '20px', fontWeight: 'bold' }}>
                    {index === 0 ? '24' : index === 1 ? '18' : '6'}
                  </div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>{label}</div>
                </div>
              </div>
            ))}
          </div>
          <h3 style={{ color: '#fff', marginBottom: '12px' }}>样本列表</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {this.state.sampleDialogues.map((dialogue, index) => (
              <div key={index} style={{
                padding: '12px',
                marginBottom: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '4px'
              }}>
                <div style={{ fontWeight: 'bold', color: '#fff' }}>{dialogue.title}</div>
                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>
                  评论数: {dialogue.comments.length} | ID: {dialogue.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // 知乎问答面板功能方法
  handleZhihuAnalyze = (question) => {
    alert(`开始分析问题: ${question.title}`);
    // 这里可以调用实际的分析API
    console.log('分析知乎问题:', question);
  };

  handlePreviewQuestion = (question) => {
    alert(`问题预览:

标题: ${question.title}
作者: ${question.author}
浏览量: ${question.views}
回答数: ${question.answers}`);
  };

  handleViewDetail = (question) => {
    alert(`详细分析报告:

问题: ${question.title}

情感分析: ${question.sentiment || '未分析'}
置信度: ${(question.confidence * 100 || 0).toFixed(1)}%

主要观点: ${question.sentiment === 'positive' ? '政策利好明显，民众满意度较高' : '需要进一步分析'}`);
  };

  // 爬虫任务管理功能方法
  handleStartSpider = (task) => {
    alert(`启动爬虫任务: ${task.name}`);
    // 更新任务状态
    console.log('启动爬虫:', task);
  };

  handlePauseSpider = (task) => {
    alert(`暂停爬虫任务: ${task.name}`);
    // 更新任务状态
    console.log('暂停爬虫:', task);
  };

  handleSpiderDetail = (task) => {
    alert(`任务详情:

名称: ${task.name}
状态: ${task.status === 'running' ? '运行中' : task.status === 'pending' ? '待启动' : '已停止'}
进度: ${task.progress}%
最后运行: ${task.lastRun}`);
  };

  // 对话样本管理功能方法
  handleEditSample = (dialogue) => {
    alert(`编辑对话样本: ${dialogue.title}\n\nID: ${dialogue.id}\n评论数: ${dialogue.comments.length}`);
    // 这里可以打开编辑对话框
  };

  handleDeleteSample = (dialogueId) => {
    if (window.confirm('确定要删除这个对话样本吗？')) {
      // 从状态中移除样本
      const updatedSamples = this.state.sampleDialogues.filter(d => d.id !== dialogueId);
      this.setState({
        sampleDialogues: updatedSamples
      });
      alert('删除成功！');
    }
  };

  handleViewSample = (dialogue) => {
    alert('查看对话样本: ' + dialogue.title);
  };
}

export default connect()(DialogueAnalysis);