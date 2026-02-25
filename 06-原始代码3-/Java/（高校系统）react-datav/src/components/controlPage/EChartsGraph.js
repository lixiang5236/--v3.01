// import React, { PureComponent } from 'react';

// class EChartsGraph extends PureComponent {
//   componentDidMount() {
//     // 通过 CDN 引入 ECharts
//     const script = document.createElement('script');
//     script.src = 'https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js';
//     script.async = true;
//     script.onload = () => this.initChart();
//     document.head.appendChild(script);
//   }

//   componentWillUnmount() {
//     // 销毁图表
//     if (this.chart) {
//       this.chart.dispose();
//     }
//   }

//   initChart() {
//     // 获取 DOM 元素
//     const chartDom = this.refs.chart;
//     // 初始化 ECharts 实例
//     this.chart = window.echarts.init(chartDom);
//     // 配置图表
//     this.chart.setOption(this.props.option);
//     // 响应式调整
//     window.addEventListener('resize', () => {
//       this.chart.resize();
//     });
//   }

//   render() {
//     return (
//       <div
//         ref="chart"
//         style={{ width: '100%', height: '100%' }}
//       />
//     );
//   }
// }

// export default EChartsGraph;









import React, { PureComponent } from 'react';

class EChartsGraph extends PureComponent {
  componentDidMount() {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js';
    script.async = true;
    script.onload = () => this.initChart();
    document.head.appendChild(script);
  }

  componentWillUnmount() {
    if (this.chart) {
      this.chart.dispose();
    }
  }

  initChart() {
    const chartDom = this.refs.chart;
    this.chart = window.echarts.init(chartDom);
    this.chart.setOption(this.props.option);
    
    // 调用 onChartReady 回调
    if (this.props.onChartReady) {
      this.props.onChartReady(this.chart);
    }

    window.addEventListener('resize', () => {
      this.chart.resize();
    });
  }

  render() {
    return (
      <div
        ref="chart"
        style={{ width: '100%', height: '100%' }}
      />
    );
  }
}

export default EChartsGraph;