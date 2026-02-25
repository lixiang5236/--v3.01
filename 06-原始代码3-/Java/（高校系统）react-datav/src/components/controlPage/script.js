async function loadGraphData() {
    try {
        const [labelsData, relationshipData] = await Promise.all([
            fetch('labels1.json').then(res => res.json()),
            fetch('relationship1.json').then(res => res.json())
        ]);

        if (!Array.isArray(labelsData) || !Array.isArray(relationshipData)) {
            throw new Error('labels1.json 或 relationship1.json 格式不正确');
        }

        // **解析节点数据**
        const nodes = labelsData.map(item => {
            const node = item.n;
            let category = 1; // 默认情感

            if (node.labels.includes('评论')) {
                category = 0;
            } else if (node.labels.includes('事件')) {
                category = 2;
            } else if (node.labels.includes('月份')) {
                category = 3;
            } else if (node.labels.includes('舆情')) {
                category = 4;
            }

            return {
                id: node.identity.toString(),
                name: node.properties.name,
                category: category,
                symbolSize: [2, 3].includes(category) ? 60 : 50 // 事件和舆情稍大
            };
        });

        // **解析关系数据**
        const links = relationshipData.flatMap(item => {
            return item.p.segments.map(segment => {
                let color = '#1f78b4'; // 默认颜色

                if (segment.relationship.type === '情感种类') {
                    color = '#ff7f0e';
                } else if (segment.relationship.type === '涉及事件') {
                    color = '#33a02c';
                } else if (segment.relationship.type === '关联月份') {
                    color = '#a6cee3';
                } else if (segment.relationship.type === '关联舆情') {
                    color = '#e31a1c';
                }

                return {
                    source: segment.start.identity.toString(),
                    target: segment.end.identity.toString(),
                    name: segment.relationship.type,
                    label: { show: true, formatter: segment.relationship.type },
                    lineStyle: { color: color, width: 2 }
                };
            });
        });

        // **ECharts 配置**
        const option = {
            tooltip: {
                formatter: function (params) {
                    const typeMap = ['评论', '情感', '事件', '月份', '舆情'];
                    if (params.dataType === 'node') {
                        return `节点: ${params.data.name} <br> 类型: ${typeMap[params.data.category]}`;
                    } else {
                        return `关系: ${params.data.name}<br>从: ${params.data.source} 到: ${params.data.target}`;
                    }
                }
            },
            legend: [{ data: ['评论', '情感', '事件', '月份', '舆情'] }],
            series: [{
                type: 'graph',
                layout: 'force',
                roam: true,
                symbolSize: 50,
                draggable: true,
                label: {
                    show: true,
                    formatter: function(params) {
                        let name = params.data.name;
                        return name.length > 5 ? name.substring(0, 5) + '...' : name;
                    }
                },
                edgeSymbol: ['circle', 'arrow'],
                edgeSymbolSize: [4, 10],
                force: { repulsion: 500, edgeLength: [50, 200] },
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
                        return ['#1f78b4', '#ff7f0e', '#33a02c', '#a6cee3', '#e31a1c'][params.data.category];
                    }
                },
                lineStyle: { width: 2, color: '#ccc' }
            }]
        };

        // **初始化 ECharts 并设置选项**
        const chart = echarts.init(document.getElementById('chart'));
        chart.setOption(option);

    } catch (error) {
        console.error("加载 JSON 数据出错:", error);
    }
}

// **加载数据**
loadGraphData();
