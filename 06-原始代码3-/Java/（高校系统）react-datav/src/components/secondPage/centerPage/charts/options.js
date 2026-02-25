import * as echarts from 'echarts';


var colors = ['#E0FBA8', '#D4FF60', '#20FFCB', '#54FFFF'];
var bgColor = '#2E2733';

var itemStyle = {
    star5: {
        color: colors[0]
    },
    star4: {
        color: colors[1]
    },
    star3: {
        color: colors[2]
    },
    star2: {
        color: colors[3]
    }
};

var data = [{
    name: '事件1',
    itemStyle: {
        normal: {
            color: colors[0]
        }
    },
    children: [{
        name: '评论1',
        children: [{
            name: '正',
            children: [{
                name: '评论2'
            }
            ]
        }],
    }, {
        name: '评论3',
        children: [{
            name: '正',
            children: [{
                name: '评论4'
            }
            ]
        }],
    }, {
        name: '评论5',
        children: [{
            name: '正',
            children: [{
                name: '评论6'
            }
            ]
        }],
    }, {
        name: '评论7',
        children: [{
            name: '中',
            children: [{
                name: '评论8'
            }
            ]
        }],
    }, {
        name: '评论9',
        children: [{
            name: '中',
            children: [{
                name: '评论10'
            }
            ]
        }],
    }, {
        name: '评论11',
        children: [{
            name: '中',
            children: [{
                name: '评论12'
            }
            ]
        }],
    }, {
        name: '评论13',
        children: [{
            name: '负',
            children: [{
                name: '评论14'
            }
            ]
        }],
    }, {
        name: '评论15',
        children: [{
            name: '负',
            children: [{
                name: '评论16'
            }
            ]
        }],
    }, {
        name: '评论17',
        children: [{
            name: '负',
            children: [{
                name: '评论18'
            }
            ]
        }],
    }]
}, {
    name: '事件2',
    itemStyle: {
        normal: {
            color: colors[1]
        }
    },
    children: [{
        name: '评论1',
        children: [{
            name: '正',
            children: [{
                name: '评论2'
            }
            ]
        }],
    }, {
        name: '评论3',
        children: [{
            name: '正',
            children: [{
                name: '评论4'
            }
            ]
        }],
    }, {
        name: '评论5',
        children: [{
            name: '正',
            children: [{
                name: '评论6'
            }
            ]
        }],
    }, {
        name: '评论7',
        children: [{
            name: '中',
            children: [{
                name: '评论8'
            }
            ]
        }],
    }, {
        name: '评论9',
        children: [{
            name: '中',
            children: [{
                name: '评论10'
            }
            ]
        }],
    }, {
        name: '评论11',
        children: [{
            name: '负',
            children: [{
                name: '评论12'
            }
            ]
        }],
    }, {
        name: '评论13',
        children: [{
            name: '负',
            children: [{
                name: '评论14'
            }
            ]
        }],
    }, {
        name: '评论15',
        children: [{
            name: '负',
            children: [{
                name: '评论16'
            }
            ]
        }],
    }]
}, {
    name: '事件3',
    itemStyle: {
        normal: {
            color: colors[2]
        }
    },
    children: [{
        name: '评论1',
        children: [{
            name: '正',
            children: [{
                name: '评论2'
            }
            ]
        }],
    }, {
        name: '评论3',
        children: [{
            name: '正',
            children: [{
                name: '评论4'
            }
            ]
        }],
    }, {
        name: '评论5',
        children: [{
            name: '正',
            children: [{
                name: '评论6'
            }
            ]
        }],
    }, {
        name: '评论7',
        children: [{
            name: '中',
            children: [{
                name: '评论8'
            }
            ]
        }],
    }, {
        name: '评论9',
        children: [{
            name: '中',
            children: [{
                name: '评论10'
            }
            ]
        }],
    }, {
        name: '评论11',
        children: [{
            name: '负',
            children: [{
                name: '评论12'
            }
            ]
        }],
    }, {
        name: '评论13',
        children: [{
            name: '负',
            children: [{
                name: '评论14'
            }
            ]
        }],
    }, {
        name: '评论15',
        children: [{
            name: '负',
            children: [{
                name: '评论16'
            }
            ]
        }],
    }]
}, {
    name: '事件4',
    itemStyle: {
        normal: {
            color: colors[3]
        }
    },
    children: [{
        name: '评论1',
        children: [{
            name: '正',
            children: [{
                name: '评论2'
            }
            ]
        }],
    }, {
        name: '评论3',
        children: [{
            name: '正',
            children: [{
                name: '评论4'
            }
            ]
        }],
    }, {
        name: '评论5',
        children: [{
            name: '正',
            children: [{
                name: '评论6'
            }
            ]
        }],
    }, {
        name: '评论7',
        children: [{
            name: '中',
            children: [{
                name: '评论8'
            }
            ]
        }],
    }, {
        name: '评论9',
        children: [{
            name: '中',
            children: [{
                name: '评论10'
            }
            ]
        }],
    }, {
        name: '评论11',
        children: [{
            name: '负',
            children: [{
                name: '评论12'
            }
            ]
        }],
    }, {
        name: '评论13',
        children: [{
            name: '负',
            children: [{
                name: '评论14'
            }
            ]
        }],
    }, {
        name: '评论15',
        children: [{
            name: '负',
            children: [{
                name: '评论16'
            }
            ]
        }],
    }]
}];




for (var j = 0; j < data.length; ++j) {
    var level1 = data[j].children;
    for (var i = 0; i < level1.length; ++i) {
        var block = level1[i].children;
        var bookScore = [];
        var bookScoreId;
        for (var star = 0; star < block.length; ++star) {
            var style = (function (name) {
                switch (name) {
                    case '正':
                        bookScoreId = 0;
                        return itemStyle.star5;
                    case '中':
                        bookScoreId = 1;
                        return itemStyle.star4;
                    case '负':
                        bookScoreId = 2;
                        return itemStyle.star3;
                }
            })(block[star].name);

            block[star].label = {
                color: style.color,
                downplay: {
                    opacity: 0.5
                }
            };

            if (block[star].children) {
                style = {
                    opacity: 1,
                    color: style.color
                };
                block[star].children.forEach(function (book) {
                    book.value = 1;
                    book.itemStyle = style;

                    book.label = {
                        color: style.color
                    };

                    var value = 1;
                    if (bookScoreId === 0 || bookScoreId === 3) {
                        value = 5;
                    }

                    if (bookScore[bookScoreId]) {
                        bookScore[bookScoreId].value += value;
                    }
                    else {
                        bookScore[bookScoreId] = {
                            color: colors[bookScoreId],
                            value: value
                        };
                    }
                });
            }
        }

        level1[i].itemStyle = {
            color: data[j].itemStyle.color
        };
    }
}
// option
export const ExampleOption = (params = {}) => ({
    header: ['事件名称', '评论用户', '评论内容', '时间', '关键词'],
    data: params || [
        ['新冠疫情', 'GalaxyShark', '//凤凰网刚经: (美国放射肿瘤学会院士: #用C...', '2020/2/4 17:13:00', '事件利益相关者'],
        ['新冠疫情', '南宁吃货王', '#广西身边事# [喜讯！广西柳州首例治愈的新冠...', '2020/2/4 20:53:00', '事件利益相关者'],
        ['新冠疫情', '煌淡', '#用CT作为新型肺炎确诊标准到不容缓#我也想不...', '2020/2/5 02:09:00', '事件利益相关者'],
        ['新冠疫情', '孙啊莎', '心怀毒意; 所以我们一起同行; 于是我们便成为...', '2020/2/13 06:53:00', '事件利益相关者']
    ]
});


