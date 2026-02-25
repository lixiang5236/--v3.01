import 'echarts-wordcloud'

export const ExampleOption = (params) => (

    //console.log(Object.values(params)),
    //console.log(datas),
    {
        tooltip: {
            show: true,
            position: 'top',
            textStyle: {
                fontSize: 30
            }
        },
        series: [{
            type: "wordCloud",
            // 网格大小，各项之间间距
            gridSize: 5,
            // 形状 circle 圆，cardioid  心， diamond 菱形，
            // triangle-forward 、triangle 三角，star五角星
            shape: 'circle',
            // 字体大小范围
            sizeRange: [20, 60],
            // 文字旋转角度范围
            rotationRange: [ 45, 0, -45,90],
            // 旋转步值
            rotationStep: 45,
            // 自定义图形
            // maskImage: maskImage,
            left: 'center',
            top: 'center',
            right: null,
            bottom: null,
            // 画布宽
            width: '90%',
            // 画布高
            height: '100%',
            //自定义图
            //   maskImage: maskImage,
            // 是否渲染超出画布的文字
            drawOutOfBound: false,
            textStyle: {
                normal: {
                    color: function (params) {
                        return 'rgb(' + [
                            Math.round(Math.random() * 200 + 55),
                            Math.round(Math.random() * 200 + 55),
                            Math.round(Math.random() * 200 + 55)
                        ].join(',') + ')';
                    }
                },
                emphasis: {
                    shadowBlur: 10,
                    shadowColor: '#2ac'
                }
            },
            data: Object.values(params)
        }]
    })


export const ExampleOption1 = (params) => (

    //console.log(Object.values(params)),
    //console.log(datas),
    {
        tooltip: {
            show: true,
            position: 'top',
            textStyle: {
                fontSize: 30
            }
        },
        series: [{
            type: "wordCloud",
            // 网格大小，各项之间间距
            gridSize: 5,
            // 形状 circle 圆，cardioid  心， diamond 菱形，
            // triangle-forward 、triangle 三角，star五角星
            shape: 'circle',
            // 字体大小范围
            sizeRange: [25, 60],
            // 文字旋转角度范围
            rotationRange: [-45, 0, 45,90],
            // 旋转步值
            rotationStep: 45,
            // 自定义图形
            // maskImage: maskImage,
            left: 'center',
            top: 'center',
            right: null,
            bottom: null,
            // 画布宽
            width: '90%',
            // 画布高
            height: '100%',
            //自定义图
            //   maskImage: maskImage,
            // 是否渲染超出画布的文字
            drawOutOfBound: false,
            textStyle: {
                normal: {
                    color: function (params) {
                    
                        return 'rgb(' + [
                            Math.round(Math.random() * 200 + 55),
                            Math.round(Math.random() * 200 + 55),
                            Math.round(Math.random() * 200 + 55)
                        ].join(',') + ')';
                    }
                },
                emphasis: {
                    shadowBlur: 10,
                    shadowColor: '#2ac'
                }
            },
            data: Object.values(params)
        }]
    })

