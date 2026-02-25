//第一版知识图谱
// import React, { PureComponent } from 'react';
// import { Box } from "./style";
// import { connect } from 'dva';
// import EChartsGraph from './EChartsGraph';
// import labelsData from './labels.json';
// import relationshipData from './relationship.json';

// class Index extends PureComponent {
//   state = {
//     categoryVisible: {
//       '评论': true,
//       '情感': true,
//       '事件': true,
//       '月份': true,
//       '舆情': true
//     }
//   };

//   // 切换类别显示状态
//   toggleCategory = (category) => {
//     this.setState(prevState => ({
//       categoryVisible: {
//         ...prevState.categoryVisible,
//         [category]: !prevState.categoryVisible[category]
//       }
//     }), () => {
//       // 状态更新后重新设置图表选项
//       if (this.chartInstance) {
//         this.chartInstance.setOption(this.getEChartsOption());
//       }
//     });
//   };

//   // 保存图表实例的引用
//   saveChartInstance = (instance) => {
//     this.chartInstance = instance;
//   };

//   getEChartsOption() {
//     // 根据显示状态过滤节点
//     const nodes = labelsData.map((item, index) => {
//       const node = item.n;
//       let category;
//       let categoryName;

//       if (node.labels.includes('评论')) {
//         category = 0;
//         categoryName = '评论';
//       } else if (node.labels.includes('情感')) {
//         category = 1;
//         categoryName = '情感';
//       } else if (node.labels.includes('事件')) {
//         category = 2;
//         categoryName = '事件';
//       } else if (node.labels.includes('月份')) {
//         category = 3;
//         categoryName = '月份';
//       } else if (node.labels.includes('舆情')) {
//         category = 4;
//         categoryName = '舆情';
//       }

//       return {
//         id: node.identity.toString(),
//         name: node.properties.name,
//         category: category,
//         categoryName: categoryName,
//         symbolSize: category === 2 ? 60 : 50,
//         // 根据类别显示状态设置节点是否显示
//         itemStyle: {
//           opacity: this.state.categoryVisible[categoryName] ? 1 : 0
//         }
//       };
//     });

//     const links = relationshipData.flatMap(item => {
//       return item.p.segments.map(segment => {
//         // 找到连线两端的节点
//         const sourceNode = nodes.find(n => n.id === segment.start.identity.toString());
//         const targetNode = nodes.find(n => n.id === segment.end.identity.toString());
        
//         // 如果任一端节点被隐藏，则边也隐藏
//         const isVisible = sourceNode && targetNode && 
//                          this.state.categoryVisible[sourceNode.categoryName] && 
//                          this.state.categoryVisible[targetNode.categoryName];
  
//         return {
//           source: segment.start.identity.toString(),
//           target: segment.end.identity.toString(),
//           name: segment.relationship.type,
//           label: { 
//             show: isVisible, 
//             formatter: segment.relationship.type 
//           },
//           lineStyle: { 
//             color: 'rgba(255, 255, 255, 0.3)',
//             width: 1,
//             opacity: isVisible ? 1 : 0  // 根据可见性设置透明度
//           }
//         };
//       });
//     });


//     return {
//       backgroundColor: 'transparent',
//       tooltip: {
//         formatter: function (params) {
//           if (params.dataType === 'node') {
//             return `节点: ${params.data.name} <br> 类型: ${params.data.categoryName}`;
//           }
//           return `关系: ${params.data.name}`;
//         }
//       },
//       series: [{
//         type: 'graph',
//         layout: 'force',
//         roam: true,
//         symbolSize: 40,
//         draggable: true,
//         label: {
//           show: true,
//           color: 'rgba(255, 255, 255, 0.8)',
//           formatter: function(params) {
//             let name = params.name;
//             return name.length > 5 ? name.substring(0, 5) + '...' : name;
//           }
//         },
//         force: { 
//           repulsion: 500,
//           edgeLength: [50, 200],
//           gravity: 0.1
//         },
//         data: nodes,
//         links: links,
//         categories: [
//           { name: '评论', itemStyle: { color: '#1f78b4' } },
//           { name: '情感', itemStyle: { color: '#ff7f0e' } },
//           { name: '事件', itemStyle: { color: '#33a02c' } },
//           { name: '月份', itemStyle: { color: '#a6cee3' } },
//           { name: '舆情', itemStyle: { color: '#e31a1c' } }
//         ],
//         itemStyle: {
//           color: function(params) {
//             const colors = {
//               0: '#1f78b4', // 评论
//               1: '#ff7f0e', // 情感
//               2: '#33a02c', // 事件
//               3: '#a6cee3', // 月份
//               4: '#e31a1c'  // 舆情
//             };
//             return colors[params.data.category];
//           }
//         }
//       }]
//     };
//   }

//   render() {
//     const buttonStyle = (category) => ({
//       padding: '8px 15px',
//       margin: '5px',
//       border: 'none',
//       borderRadius: '4px',
//       cursor: 'pointer',
//       opacity: this.state.categoryVisible[category] ? 1 : 0.5,
//       transition: 'opacity 0.3s'
//     });

//     const buttonColors = {
//       '评论': { backgroundColor: '#1f78b4', color: 'white' },
//       '情感': { backgroundColor: '#ff7f0e', color: 'white' },
//       '事件': { backgroundColor: '#33a02c', color: 'white' },
//       '月份': { backgroundColor: '#a6cee3', color: 'white' },
//       '舆情': { backgroundColor: '#e31a1c', color: 'white' }
//     };

//     return (
//       <Box>
//         {/* 知识图谱容器 */}
//         <div style={{ 
//           position: 'absolute',
//           top: '60px',
//           left: 0,
//           width: '100%',
//           height: 'calc(100% - 60px)',
//           pointerEvents: 'none',
//           zIndex: 1
//         }}>
//           <div style={{ 
//             width: '100%',
//             height: '100%',
//             pointerEvents: 'auto'
//           }}>
//             <EChartsGraph 
//               option={this.getEChartsOption()} 
//               onChartReady={this.saveChartInstance}
//             />
//           </div>
//         </div>

//         {/* 侧边分类按钮 */}
//         <div className="overlay-box" style={{ zIndex: 2 }}>
//           {Object.keys(buttonColors).map(category => (
//             <button
//               key={category}
//               onClick={() => this.toggleCategory(category)}
//               style={{
//                 ...buttonStyle(category),
//                 ...buttonColors[category]
//               }}
//             >
//               {category}
//             </button>
//           ))}
//         </div>
//       </Box>
//     );
//   }
// }

// export default connect()(Index);













import React, { PureComponent } from 'react';
import { Box } from "./style";
import { connect } from 'dva';
import EChartsGraph from './EChartsGraph';
import labelsData from './labels.json';
import relationshipData from './relationship.json';

class Index extends PureComponent {
  state = {
    categoryVisible: {
      '评论': true,
      '情感': true,
      '事件': true,
      '月份': true,
      '舆情': true
    }
  };

  toggleCategory = (category) => {
    this.setState(prevState => ({
      categoryVisible: {
        ...prevState.categoryVisible,
        [category]: !prevState.categoryVisible[category]
      }
    }), () => {
      if (this.chartInstance) {
        this.chartInstance.setOption(this.getEChartsOption());
      }
    });
  };

  saveChartInstance = (instance) => {
    this.chartInstance = instance;
  };

  getEChartsOption() {
    const nodes = labelsData.map((item, index) => {
      const node = item.n;
      let category;
      let categoryName;

      if (node.labels.includes('评论')) {
        category = 0;
        categoryName = '评论';
      } else if (node.labels.includes('情感')) {
        category = 1;
        categoryName = '情感';
      } else if (node.labels.includes('事件')) {
        category = 2;
        categoryName = '事件';
      } else if (node.labels.includes('月份')) {
        category = 3;
        categoryName = '月份';
      } else if (node.labels.includes('舆情')) {
        category = 4;
        categoryName = '舆情';
      }

      return {
        id: node.identity.toString(),
        name: node.properties.name,
        category: category,
        categoryName: categoryName,
        symbolSize: category === 2 ? 60 : 50,
        itemStyle: {
          opacity: this.state.categoryVisible[categoryName] ? 1 : 0,
          borderWidth: 2,
          shadowColor: 'rgba(0, 0, 0, 0.3)',
          shadowBlur: 10
        }
      };
    });

    const links = relationshipData.flatMap(item => {
      return item.p.segments.map(segment => {
        const sourceNode = nodes.find(n => n.id === segment.start.identity.toString());
        const targetNode = nodes.find(n => n.id === segment.end.identity.toString());
        
        const isVisible = sourceNode && targetNode && 
                         this.state.categoryVisible[sourceNode.categoryName] && 
                         this.state.categoryVisible[targetNode.categoryName];
  
        return {
          source: segment.start.identity.toString(),
          target: segment.end.identity.toString(),
          name: segment.relationship.type,
          label: { 
            show: isVisible, 
            formatter: segment.relationship.type,
            fontSize: 12,
            color: 'rgba(255, 255, 255, 0.8)'
          },
          lineStyle: { 
            color: 'rgba(255, 255, 255, 0.3)',
            width: 2,
            opacity: isVisible ? 1 : 0,
            curveness: 0.3
          }
        };
      });
    });

    return {
      backgroundColor: 'transparent',
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        borderRadius: 8,
        padding: [10, 15],
        textStyle: {
          color: '#fff',
          fontSize: 13
        },
        formatter: function (params) {
          if (params.dataType === 'node') {
            return `<strong>${params.data.name}</strong><br/>类型: ${params.data.categoryName}`;
          }
          return `<strong>关系:</strong> ${params.data.name}`;
        }
      },
      series: [{
        type: 'graph',
        layout: 'force',
        roam: true,
        symbolSize: 40,
        draggable: true,
        label: {
          show: true,
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: 12,
          fontWeight: 'bold',
          formatter: function(params) {
            let name = params.name;
            return name.length > 5 ? name.substring(0, 5) + '...' : name;
          }
        },
        edgeSymbol: ['circle', 'arrow'],
        edgeSymbolSize: [4, 10],
        force: { 
          repulsion: 800,
          edgeLength: [80, 200],
          gravity: 0.2
        },
        data: nodes,
        links: links,
        categories: [
          { name: '评论', itemStyle: { color: '#1f78b4' } },
          { name: '情感', itemStyle: { color: '#ff7f0e' } },
          { name: '事件', itemStyle: { color: '#33a02c' } },
          { name: '月份', itemStyle: { color: '#a6cee3' } },
          { name: '舆情', itemStyle: { color: '#e31a1c' } }
        ],
        itemStyle: {
          color: function(params) {
            const colors = {
              0: '#1f78b4',
              1: '#ff7f0e',
              2: '#33a02c',
              3: '#a6cee3',
              4: '#e31a1c'
            };
            return colors[params.data.category];
          }
        }
      }]
    };
  }

  render() {
    const buttonStyle = (category) => ({
      padding: '10px 20px',
      margin: '8px',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '20px',
      cursor: 'pointer',
      opacity: this.state.categoryVisible[category] ? 1 : 0.3,
      transition: 'all 0.3s ease',
      fontSize: '14px',
      fontWeight: 'bold',
      boxShadow: this.state.categoryVisible[category] 
        ? '0 4px 15px rgba(0, 0, 0, 0.2)' 
        : 'none',
      transform: this.state.categoryVisible[category] 
        ? 'translateY(0)' 
        : 'translateY(2px)',
      letterSpacing: '1px'
    });

    const buttonColors = {
      '评论': { backgroundColor: '#1f78b4', color: 'white' },
      '情感': { backgroundColor: '#ff7f0e', color: 'white' },
      '事件': { backgroundColor: '#33a02c', color: 'white' },
      '月份': { backgroundColor: '#a6cee3', color: 'white' },
      '舆情': { backgroundColor: '#e31a1c', color: 'white' }
    };

    return (
      <Box>
        <div style={{ 
          position: 'absolute',
          top: '60px',
          left: 0,
          width: '100%',
          height: 'calc(100% - 60px)',
          pointerEvents: 'none',
          zIndex: 1
        }}>
          <div style={{ 
            width: '100%',
            height: '100%',
            pointerEvents: 'auto'
          }}>
            <EChartsGraph 
              option={this.getEChartsOption()} 
              onChartReady={this.saveChartInstance}
            />
          </div>
        </div>

        <div className="overlay-box" style={{ 
          zIndex: 2,
          background: 'rgba(0, 0, 0, 0.1)',
          padding: '15px 10px',
          borderRadius: '15px',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '5px'
        }}>
          {Object.keys(buttonColors).map(category => (
            <button
              key={category}
              onClick={() => this.toggleCategory(category)}
              style={{
                ...buttonStyle(category),
                ...buttonColors[category]
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </Box>
    );
  }
}

export default connect()(Index);