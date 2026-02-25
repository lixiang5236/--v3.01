import * as echarts from 'echarts';


//图表一
let arr1 = []
let arr2 = []
let arr3 = []
let arr4 = []
function chart1(params) {
    if (params !== undefined) {
        arr1 = params[0];
        arr2 = params[1]
    }
    if (arr1 !== undefined && arr2 !== undefined) {
        arr3 = arr1;
        arr4 = arr2
    }

}
export const ExampleOption1 = (params) => (
    chart1(params),
    {
        legend: [{
            orient: 'vertical',  // 竖直排列
            top: 'middle',      // 垂直居中
            left: '10%',        // 左边图例位置
            data: arr3.slice(0, 4),  // 前4个按钮
            textStyle: {
                color: "#fff",
                fontSize: 10
            },
            itemWidth: 10,
            itemHeight: 10,
            itemGap: 10         // 按钮之间的间距
        },
        {
            orient: 'vertical',  // 竖直排列
            top: 'middle',      // 垂直居中
            right: '10%',       // 右边图例位置
            data: arr3.slice(4), // 后4个按钮
            textStyle: {
                color: "#fff",
                fontSize: 10
            },
            itemWidth: 10,
            itemHeight: 10,
            itemGap: 10         // 按钮之间的间距
        }],
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b} : {c} ({d}%)'
        },
        series: [{
            name: '百分比',
            type: 'pie',
            radius: ['20%', '60%'],
            center: ['50%', '50%'],  // 饼图居中
            roseType: 'radius',
            label: {
                show: true,
                normal: {
                    position: 'outside',
                    fontSize: 12
                }
            },
            labelLine: {
                length: 1,
                length2: 20,
                smooth: true
            },
            data: [{
                value: arr4[0],
                name: arr3[0],
                itemStyle: {
                    color: "rgba(23,255,243,0.7)",    // 青色
                    borderColor: "rgba(23,255,243,1)",
                    borderWidth: 3
                }
            },
            {
                value: arr4[1],
                name: arr3[1],
                itemStyle: {
                    color: "rgba(119,61,190,0.7)",
                    borderColor: "rgba(119,61,190,1)",
                    borderWidth: 3
                }
            },
            {
                value: arr4[2],
                name: arr3[2],
                itemStyle: {
                    color: "rgba(220,20,60,0.7)",
                    borderColor: "rgba(220,20,60,1)",
                    borderWidth: 3
                }
            },
            {
                value: arr4[3],
                name: arr3[3],
                itemStyle: {
                    color: "rgba(255,165,0,0.7)",
                    borderColor: "rgba(255,165,0,1)",
                    borderWidth: 3
                }
            },
            {
                value: arr4[4],
                name: arr3[4],
                itemStyle: {
                    color: "rgba(0,255,0,0.7)",
                    borderColor: "rgba(0,255,0,1)",
                    borderWidth: 3
                }
            },
            {
                value: arr4[5],
                name: arr3[5],
                itemStyle: {
                    color: "rgba(255,255,0,0.7)",
                    borderColor: "rgba(255,255,0,1)",
                    borderWidth: 3
                }
            },
            {
                value: arr4[6],
                name: arr3[6],
                itemStyle: {
                    color: "rgba(255,250,250,0.7)",
                    borderColor: "rgba(255,250,250,1)",
                    borderWidth: 3
                }
            },
            {
                value: arr4[7],
                name: arr3[7],
                itemStyle: {
                    color: "rgba(128,128,128,0.7)",
                    borderColor: "rgba(128,128,128,1)",
                    borderWidth: 3
                }
            }]
        }]
    }
);

export const ExampleOption2 = (params) => (
    chart1(params),
    //console.log(arr3[0], arr4),
    {
        width: '95%',
        height: 'auto',
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            data: [arr3[0], arr3[1], arr3[2]],
            align: 'left',
            right: 10,
            textStyle: {
                color: "#fff"
            },
            itemWidth: 10,
            itemHeight: 10,
            itemGap: 10
        },
        grid: {
            top: '25%',
            left: '3%',
            right: '4%',
            bottom: '5%',
            containLabel: true
        },
        xAxis: [{
            type: 'category',
            data: ['北京',
                '上海',
                '江苏',
                '广东',
            ],
            axisLine: {
                show: true,
                lineStyle: {
                    color: "#063374",
                    width: 1,
                    type: "solid"
                }
            },
            axisTick: {
                show: false,
            },
            axisLabel: {
                show: true,
                textStyle: {
                    color: "#00c7ff",
                }
            },
        }],
        yAxis: [{
            name: "占比",
            type: 'value',
            axisLabel: {
                formatter: '{value} %',
                textStyle: {
                    fontSize: 10
                }
            },
            axisTick: {
                show: false,
            },
            axisLine: {
                show: false,
                lineStyle: {
                    color: "#00c7ff",
                    width: 1,
                    type: "solid"
                },
            },
            splitLine: {
                lineStyle: {
                    color: "#063374",
                }
            }
        }],
        series: [{
            name: arr3[0],
            type: 'bar',
            data: arr4[0],
            barWidth: 10, //柱子宽度
            barGap: 0.5, //柱子之间间距
            itemStyle: {
                normal: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#00CDCD'
                    }, {
                        offset: 1,
                        color: '#000'
                    }]),
                    opacity: 1,
                }
            }
        }, {
            name: arr3[1],
            type: 'bar',
            data: arr4[1],
            barWidth: 10,
            barGap: 0.3,
            itemStyle: {
                normal: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#8470FF'
                    }, {
                        offset: 1,
                        color: '#000'
                    }]),
                    opacity: 1,
                }
            }
        }, {
            name: arr3[2], // 设置图例名称
            type: 'bar', // 设置图表类型为柱状图
            data: arr4[2], // 设置数据
            barWidth: 10, // 柱子宽度
            barGap: 0.2, // 柱子之间间距
            itemStyle: { // 设置样式
                normal: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#FFA500' // 渐变起始颜色
                    }, {
                        offset: 1,
                        color: '#000' // 渐变结束颜色
                    }]),
                    opacity: 1, // 透明度
                }
            }
        }]
    });





//图表三
export const ExampleOption3 = (params) => (
    chart1(params),
    //console.log(arr3[0], arr4),
    {
        width: '95%',
        height: 'auto',
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
        },
        legend: {
            data: [arr3[0], arr3[1], arr3[2]],
            align: 'left',
            right: 10,
            textStyle: {
                color: "#fff"
            },
            itemWidth: 10,
            itemHeight: 10,
            itemGap: 10
        },
        grid: {
            top: '25%',
            left: '3%',
            right: '4%',
            bottom: '5%',
            containLabel: true
        },
        xAxis: [{
            type: 'category',
            data: ['初始期',
                '爆发期',
                '衰退期',
                '平息期',
            ],
            axisLine: {
                show: true,
                lineStyle: {
                    color: "#063374",
                    width: 1,
                    type: "solid"
                }
            },
            axisTick: {
                show: false,
            },
            axisLabel: {
                show: true,
                textStyle: {
                    color: "#00c7ff",
                }
            },
        }],
        yAxis: [{
            name: "占比",
            type: 'value',
            axisLabel: {
                formatter: '{value} %',
                textStyle: {
                    fontSize: 10
                }
            },
            axisTick: {
                show: false,
            },
            axisLine: {
                show: false,
                lineStyle: {
                    color: "#00c7ff",
                    width: 1,
                    type: "solid"
                },
            },
            splitLine: {
                lineStyle: {
                    color: "#063374",
                }
            }
        }],
        series: [{
            name: arr3[0],
            type: 'bar',
            data: arr4[0],
            barWidth: 10, //柱子宽度
            barGap: 0.5, //柱子之间间距
            itemStyle: {
                normal: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#00CDCD'
                    }, {
                        offset: 1,
                        color: '#000'
                    }]),
                    opacity: 1,
                }
            }
        }, {
            name: arr3[1],
            type: 'bar',
            data: arr4[1],
            barWidth: 10,
            barGap: 0.3,
            itemStyle: {
                normal: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#8470FF'
                    }, {
                        offset: 1,
                        color: '#000'
                    }]),
                    opacity: 1,
                }
            }
        }, {
            name: arr3[2], // 设置图例名称
            type: 'bar', // 设置图表类型为柱状图
            data: arr4[2], // 设置数据
            barWidth: 10, // 柱子宽度
            barGap: 0.2, // 柱子之间间距
            itemStyle: { // 设置样式
                normal: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#FFA500' // 渐变起始颜色
                    }, {
                        offset: 1,
                        color: '#000' // 渐变结束颜色
                    }]),
                    opacity: 1, // 透明度
                }
            }
        }]
    });




//图表四
export const ExampleOption4 = (params) => (
    //console.log(params),
    {
        width: '90%',
        grid: {
            left: '5%',
            right: '5%',
            bottom: '0%',
            top: '10%',
            containLabel: true
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'none'
            },
            formatter: function (params) {
                return params[0].name + '<br/>' +
                    "<span style='display:inline-block;margin-right:5px;border-radius:10px;width:9px;height:9px;background-color:rgba(36,207,233,0.9)'></span>" +
                    params[0].seriesName + ' : ' + params[0].value + ' %<br/>'
            }
        },
        xAxis: {
            show: false,
            type: 'value'
        },
        yAxis: [{
            type: 'category',
            inverse: true,
            axisLabel: {
                show: true,
                textStyle: {
                    color: '#fff'
                },
            },
            splitLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLine: {
                show: false
            },
            data: params[0]
        }, {
            type: 'category',
            inverse: true,
            axisTick: 'none',
            axisLine: 'none',
            show: true,
            axisLabel: {
                textStyle: {
                    color: '#ffffff',
                    fontSize: '12'
                },
                formatter: function (value) {
                    value = parseFloat(value);
                    if (value >= 0) {
                        return value + '%';
                    } else {
                        return value;
                    }
                },
            },
            data: params[1]
        }],
        series: [{
            name: '百分比',
            type: 'bar',
            zlevel: 1,
            itemStyle: {
                normal: {
                    barBorderRadius: 30,
                    color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
                        offset: 0,
                        color: 'rgb(57,89,255,1)'
                    }, {
                        offset: 1,
                        color: 'rgb(46,200,207,1)'
                    }]),
                },
            },
            barWidth: 5,
            data: params[1]
        },
        {
            name: '背景',
            type: 'bar',
            barWidth: 20,
            barGap: '-100%',
            data: params[1],
            itemStyle: {
                normal: {
                    color: 'rgba(24,31,68,1)',
                    barBorderRadius: 30,
                }
            },
        },
        ]
    });