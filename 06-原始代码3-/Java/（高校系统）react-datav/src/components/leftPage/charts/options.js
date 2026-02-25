import * as echarts from 'echarts';

//图表一
function chart1(datas) {
    // console.log(datas);
    let name = datas[0];
    let value = datas[1];

    return {
        name: name,
        value: value,
    }

}
let rich = {
    white: {
        color: '#ddd',
        align: 'center',
        padding: [7, 0]
    }
};
let placeHolderStyle = {
    normal: {
        label: {
            show: false
        },
        labelLine: {
            show: false
        },
        color: 'rgba(0, 0, 0, 0)',
        borderColor: 'rgba(0, 0, 0, 0)',
        borderWidth: 0
    }
};
let data1 = [];
let total = 0;
function one(datas) {
    data1 = [];
    for (let i = 0; i < 7; i++) {
        if (chart1(datas).name && chart1(datas).name[i] && chart1(datas).value && chart1(datas).value[i] !== undefined) {
            // 数据已加载，可以安全地访问  
            //console.log(chart1(datas).name[i]);
            total = 0;
            for (let i = 0; i < 7; i++) {
                total += chart1(datas).value[i];
                //console.log(total);
            }
            data1.push({
                value: chart1(datas).value[i],
                name: chart1(datas).name[i],
                itemStyle: {
                    normal: {
                        borderWidth: 4.5,
                        shadowBlur: 20,
                        borderColor: new echarts.graphic.LinearGradient(0, 0, 1, 1, [{
                            offset: 0,
                            color: '#7777eb'
                        }, {
                            offset: 1,
                            color: '#70ffac'
                        }]),
                        shadowColor: 'rgba(142, 152, 241, 0.6)'
                    }
                }
            }, {
                value: 4,
                name: '',
                itemStyle: placeHolderStyle
            });
        }

    }
}

export const ExampleOption1 = (params) => (
    // console.log(scaleData.length),
    one(params),
    //console.log(params),
    {

        tooltip: {
            show: false
        },
        series: [{
            name: '',
            type: 'pie',
            clockWise: false,
            radius: [32, 39],
            hoverAnimation: false,
            itemStyle: {
                normal: {
                    label: {
                        show: true,
                        position: 'outside',
                        color: '#ddd',
                        formatter: function (params) {
                            let percent = 0;
                            percent = ((params.value / total) * 100).toFixed(2);
                            if (params.name !== '') {
                                //console.log(percent, params.value, total);
                                return params.name + '{white|' + percent + '%}';

                            } else {
                                return '';
                            }
                        },
                        rich: rich
                    },
                    labelLine: {
                        length: 5,
                        length2: 10,
                        show: true,
                        color: '#00ffff',
                    }
                }
            },
            data: data1
        }],
    });




// 图表二
function chart(datas) {
    // console.log(datas);
    let unit = '情感';
    let names = datas[0];
    let lineX = ['初始期', '爆发期', '衰退期', '平息期'];
    let value = datas[1];

    return {
        unit: unit,
        names: names,
        lineX: lineX,
        value: value,
    }

}

let color = ['rgba(23, 255, 243', 'rgba(119,61,190', 'rgba(220,20,60', 'rgba(255,165,0', 'rgba(0,255,0', 'rgba(255,255,0', 'rgba(255,250,250','rgba(128,128,128']
let lineY = []

// function lineY1(datas) {
//     console.log(chart(datas).names);
// }

function lineY1(datas) {
    lineY = [];
    if (chart(datas).names) {
        for (let i = 0; i < chart(datas).names.length; i++) {
            let x = i;
            if (x > color.length - 1) {
                x = color.length - 1
            }
            let data = {
                name: chart(datas).names[i],
                type: 'line',
                color: color[x] + ')',
                smooth: true,
                areaStyle: {
                    normal: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                            offset: 0,
                            color: color[x] + ', 0.3)'
                        }, {
                            offset: 0.8,
                            color: color[x] + ', 0)'
                        }], false),
                        shadowColor: 'rgba(0, 0, 0, 0.1)',
                        shadowBlur: 10
                    }
                },
                symbol: 'circle',
                symbolSize: 5,
                data: chart(datas).value[i]
            }
            lineY.push(data)
        }
    }

}


export const ExampleOption2 = (params) => (
    //console.log(lineY1(params)),
    //console.log(chart(params)),
    // charts = chart(params),
    lineY1(params),
    {
        width: '90%',
        height: 'auto',
        tooltip: {
            trigger: 'axis',
        },
        legend: {
            data: chart(params).names,
            textStyle: {
                fontSize: 10,
                color: 'rgb(0,253,255,0.6)'
            },
            right: '4%',
            itemWidth: 6,
            itemHeight: 10
        },
        grid: {
            top: '25%',
            left: '3%',
            right: '3%',
            bottom: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: chart(params).lineX,
            axisLabel: {
                textStyle: {
                    color: 'rgb(0,253,255,0.6)'
                },
                formatter: function (params) {
                    return params.split(' ')[0]
                }
            }
        },
        yAxis: {
            name: chart(params).unit,
            type: 'value',
            axisLabel: {
                formatter: '{value}%',
                textStyle: {
                    color: 'rgb(0,253,255,0.6)',
                    fontSize: 8
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgb(23,255,243,0.3)'
                }
            },
            axisLine: {
                lineStyle: {
                    color: 'rgb(0,253,255,0.6)'
                }
            }
        },
        series: lineY,

    })


// 图表三
// 修改颜色数组与图表二保持一致
let color2 = [
    'rgba(23, 255, 243',  // Ha - 青色
    'rgba(119, 61, 190',  // Li - 紫色
    'rgba(220, 20, 60',   // Su - 红色
    'rgba(255, 165, 0',   // No - 橙色
    'rgba(0, 255, 0',     // Fe - 绿色
    'rgba(255, 255, 0',   // An - 黄色
    'rgba(255, 250, 250', // Sa - 白色
    'rgba(128, 128, 128'  // Di - 灰色
]
let lineY2 = []
function lineY3(datas) {
    lineY2 = [];
    if (chart(datas).names) {
        for (let i = 0; i < chart(datas).names.length; i++) {
            let x = i;
            if (x > color2.length - 1) {
                x = color2.length - 1
            }
            let data = {
                name: chart(datas).names[i],
                type: 'line',
                color: color2[x] + ')',  // 使用color2数组
                smooth: true,
                areaStyle: {
                    normal: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                            offset: 0,
                            color: color2[x] + ', 0.3)'
                        }, {
                            offset: 0.8,
                            color: color2[x] + ', 0)'
                        }], false),
                        shadowColor: 'rgba(0, 0, 0, 0.1)',
                        shadowBlur: 10
                    }
                },
                symbol: 'circle',
                symbolSize: 5,
                data: chart(datas).value[i]
            }
            lineY2.push(data)
        }
    }
}

export const ExampleOption3 = (params) => (
    lineY3(params),
    {
        width: '90%',
        height: 'auto',
        tooltip: {
            trigger: 'axis',
        },
        legend: {
            data: chart(params).names,
            textStyle: {
                fontSize: 10,  // 修改字体大小与图表二一致
                color: 'rgb(0,253,255,0.6)'
            },
            right: '4%',
            itemWidth: 6,    // 修改图例宽度与图表二一致
            itemHeight: 10   // 修改图例高度与图表二一致
        },
        // ... 其他配置保持不变 ...
        grid: {
            top: '25%',
            left: '3%',
            right: '3%',
            bottom: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: chart(params).lineX,
            axisLabel: {
                textStyle: {
                    color: 'rgb(0,253,255,0.6)'
                },
                formatter: function (params) {
                    return params.split(' ')[0]
                }
            }
        },
        yAxis: {
            name: chart(params).unit,
            type: 'value',
            axisLabel: {
                formatter: '{value}%',
                textStyle: {
                    color: 'rgb(0,253,255,0.6)',
                    fontSize: 8
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgb(23,255,243,0.3)'
                }
            },
            axisLine: {
                lineStyle: {
                    color: 'rgb(0,253,255,0.6)'
                }
            }
        },
        series: lineY2,

    })




//图表四
let highlight = '#03b7c9';
let demoData = []
function chart4(params) {
    demoData = [
        { name: '事件本身', value: params[0], unit: '%', pos: ['25%', '50%'], range: [0, 100], colora: '#1db0d2', colorb: '#44ceef' },
        { name: '利益相关者', value: params[1], unit: '%', pos: ['75%', '50%'], range: [0, 100], colora: '#e6658f', colorb: '#f8a58b' },

    ];
}
export const ExampleOption4 = (params) => (
    //console.log(params[0]),
    chart4(params),
    {
        series: (function () {
            let result = [];

            demoData.forEach(function (item) {
                result.push(
                    // 外围刻度
                    {
                        type: 'gauge',
                        center: item.pos,
                        radius: '70%',
                        splitNumber: item.splitNum || 10,
                        min: 0,
                        max: 100,
                        startAngle: 225,
                        endAngle: -45,
                        axisLine: {
                            show: true,
                            lineStyle: {
                                width: 1,
                                color: [[1, 'rgba(0,0,0,0)']]
                            }
                        },//仪表盘轴线
                        axisTick: {
                            show: true,
                            lineStyle: {
                                color: 'rgba(255,255,255,0.6)',
                                width: 1
                            },
                            length: -8
                        },//刻度样式
                        splitLine: {
                            show: true,
                            length: -15,
                            lineStyle: {
                                color: 'rgba(255,255,255,0.6)'
                            }
                        },//分隔线样式
                        axisLabel: {
                            show: false,
                            distance: -20,
                            textStyle: {
                                color: highlight,
                                fontSize: '14',
                                fontWeight: 'bold'
                            }
                        },
                        pointer: {
                            show: 0
                        },
                        detail: {
                            show: 0
                        }
                    },

                    // 内侧指针、数值显示
                    {
                        name: item.name,
                        type: 'gauge',
                        center: item.pos,
                        radius: '60%',
                        startAngle: 225,
                        endAngle: -45,
                        min: 0,
                        max: 100,
                        axisLine: {
                            show: true,
                            lineStyle: {
                                width: 6,
                                color: [
                                    [
                                        item.value / 100, new echarts.graphic.LinearGradient(
                                            0, 0, 1, 0, [{
                                                offset: 0,
                                                color: item.colora,
                                            },
                                            {
                                                offset: 1,
                                                color: item.colorb,
                                            }
                                        ]
                                        )
                                    ],
                                    [
                                        1, '#222e7d'
                                    ]
                                ]
                            }
                        },
                        axisTick: {
                            show: 0,
                        },
                        splitLine: {
                            show: 0,
                        },
                        axisLabel: {
                            show: 0
                        },
                        pointer: {
                            show: false,
                            length: '105%'
                        },
                        detail: {
                            show: true,
                            offsetCenter: [0, '15%'],
                            textStyle: {
                                fontSize: 25,
                                color: '#fff'
                            },
                            formatter: [
                                '{value} ' + (item.unit || ''),
                                '{name|' + item.name + '}'
                            ].join('\n'),
                            rich: {
                                name: {
                                    fontSize: 15,
                                    lineHeight: 30,
                                    color: '#ddd'
                                }
                            }
                        },
                        itemStyle: {
                            normal: {
                                color: highlight,
                            }
                        },
                        data: [{
                            value: item.value
                        }]
                    }
                );
            });

            return result;
        })()
    });
