import 'echarts/map/js/china';

export const ExampleOption = (params = []) => ({
    header: ['事件名称', '评论用户', '评论内容', '时间', '情感分析'],
    data: params  // 直接使用传入的数据数组
});

export const ExampleOption1 = (params) => (
    {
        title: {
            text: '各省评论人数图',
            textStyle: {
                fontSize: 15,
                color: '#00ffff'
            },
            y: 20,
            x: 'center'
        },
        tooltip: {
            show: true,
            formatter: function (params) {
                return params.name + '：' + params.value + '%'
            },
        },
        visualMap: {
            //type: 'continuous',
            calculable: true,
            text: ['高', '低'],
            showLabel: true,
            seriesIndex: [0],
            min: 0,
            max: 14,
            inRange: {
                color: ['#edfbfb', '#b7d6f3', '#40a9ed', '#3598c1', '#215096',]
            },
            textStyle: {
                color: '#fff'
            },
            bottom: 60,
            right: 'right',
        },

        geo: {
            roam: false,
            map: 'china',
            top: 30,
            left: 100,
            label: {
                normal: {
                    show: true,
                    textStyle: {
                        color: 'rgba(169,169,169)'
                    }
                },
                emphasis: {
                    textStyle: {
                        color: 'rgba(169,169,169)'
                    }
                }
            },
            itemStyle: {
                normal: {
                    areaColor: 'rgba(0,255,255,.02)',
                    borderColor: '#00ffff',
                    borderWidth: 1.5,
                    shadowColor: '#00ffff',
                },
                emphasis: {
                    areaColor: '#00ffff'
                }
            },
            regions: [{
                name: '南海诸岛',
                value: 0,
                itemStyle: {
                    normal: {
                        opacity: 1,
                        label: {
                            show: false
                        }
                    }
                }
            }],
        },
        series: [{
            name: 'mapSer',
            type: 'map',
            roam: false,
            geoIndex: 0,
            label: {
                normal: {
                    show: true,
                    textStyle: {
                        color: '#fff'
                    }
                },
                emphasis: {
                    textStyle: {
                        color: '#fff'
                    }
                }
            },
            data: Object.values(params)
        }]
    })