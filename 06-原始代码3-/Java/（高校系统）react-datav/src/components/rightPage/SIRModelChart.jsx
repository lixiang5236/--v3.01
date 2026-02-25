import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const SIRModelChart = ({ params }) => {
  const chartRef = useRef();

  useEffect(() => {
    const {
      N, S0_ratio, I0_ratio, R0_ratio,
      beta_0, gamma, intervene_time, alpha, t_max, steps
    } = Object.fromEntries(Object.entries(params).map(([k, v]) => [k, parseFloat(v)]));

    const dt = t_max / steps;
    let S = [S0_ratio * N];
    let I = [I0_ratio * N];
    let R = [R0_ratio * N];
    let time = [0];

    for (let i = 1; i <= steps; i++) {
      const t = i * dt;
      const beta = t >= intervene_time ? beta_0 * (1 - alpha) : beta_0;
      const dS = -beta * S[i - 1] * I[i - 1] / N;
      const dI = beta * S[i - 1] * I[i - 1] / N - gamma * I[i - 1];
      const dR = gamma * I[i - 1];
      S.push(S[i - 1] + dS * dt);
      I.push(I[i - 1] + dI * dt);
      R.push(R[i - 1] + dR * dt);
      time.push(t);
    }

    const chart = echarts.init(chartRef.current);
    chart.setOption({
      title: {
        text: 'SIR 模拟结果',
        textStyle: {
          color: '#0ff',
          fontSize: 20
        }
      },
      tooltip: {
        trigger: 'axis',
        textStyle: {
          fontSize: 16
        }
      },
      legend: {
        data: ['易感者', '感染者', '恢复者'],
        textStyle: {
          color: '#fff',
          fontSize: 18  // ✅ 字体变大
        }
      },
      xAxis: {
        type: 'category',
        data: time.map(t => t.toFixed(3)),
        axisLabel: {
          color: '#fff',
          fontSize: 14  // ✅ x轴文字变大
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          color: '#fff',
          fontSize: 14  // ✅ y轴文字变大
        }
      },
      series: [
        {
          name: '易感者',
          type: 'line',
          smooth: true,
          lineStyle: { width: 6 },
          data: S.map(x => x.toFixed(0)),
        },
        {
          name: '感染者',
          type: 'line',
          smooth: true,
          lineStyle: { width: 6 },
          data: I.map(x => x.toFixed(0)),
        },
        {
          name: '恢复者',
          type: 'line',
          smooth: true,
          lineStyle: { width: 6 },
          data: R.map(x => x.toFixed(0)),
        },
      ],
      grid: {
        left: 60,
        right: 20,
        bottom: 40,
        top: 60
      }
    });


    return () => chart.dispose();
  }, [params]);

  return <div ref={chartRef} style={{ width: '100%', height: 300 }} />;
};

export default SIRModelChart;
