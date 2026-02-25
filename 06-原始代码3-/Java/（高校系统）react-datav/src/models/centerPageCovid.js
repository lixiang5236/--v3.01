// import { getCenterPageCovidData } from '../services/index';
// export default {
//     // 命名空间 (必填)
//     namespace: 'centerPageCovid',

//     // 数据
//     state: {},

//     // 路由监听
//     subscriptions: {
//         setup({ dispatch, history }) {
//             return history.listen((location, action) => {
//                 // 参数可以直接简写成{pathname}
//                 if (location.pathname === '/') {
//                     dispatch({ type: 'getCenterPageCovidData' });
//                 }
//             });
//         },
//     },

//     // 异步请求
//     effects: {
//         *getCenterPageCovidData({ payload }, { call, put }) {
//             const data = yield call(getCenterPageCovidData);
//             // console.log(data.data);
//             const Data = data.data.map(event => {
//                 const normalTime = new Date(event[3]).toLocaleString(); // 使用Date对象将时间字符串转换为正常时间格式
//                 const newData = [...event.slice(0, 3), normalTime, event[4]]; // 将转换后的时间替换原来的时间字符串
//                 newData[0] = typeof newData[0] === 'string' && newData[0].includes('covid') ? '新冠疫情' : newData[0];
//                 return newData;
//             });
//             if (data) {
//                 yield put({
//                     type: 'setData',
//                     payload: Data,
//                 });
//             } else {
//                 console.log(`获取数据失败`);
//             }
//         },
//     },

//     // 同步操作
//     reducers: {
//         setData(state, action) {
//             return { ...state, ...action.payload };
//         },
//     },
// };





import { getCenterPageCovidData } from '../services/index';
export default {
    namespace: 'centerPageCovid',

    // 初始化状态为数组
    state: [],

    subscriptions: {
        setup({ dispatch, history }) {
            return history.listen((location, action) => {
                if (location.pathname === '/') {
                    dispatch({ type: 'getCenterPageCovidData' });
                }
            });
        },
    },

    effects: {
        *getCenterPageCovidData({ payload }, { call, put }) {
            try {
                const response = yield call(getCenterPageCovidData);
                if (response && response.data) {
                    // 处理数据
                    const formattedData = response.data.map(event => [
                        // 如果事件名是 covid，转换为"新冠疫情"
                        event[0] === 'covid' ? '姜萍事件' : event[0],
                        event[1],  // 用户名
                        event[2],  // 评论内容
                        new Date(event[3]).toLocaleString(), // 格式化时间
                        event[4]   // 事件对象
                    ]);

                    // 直接存储数组数据
                    yield put({
                        type: 'setData',
                        payload: formattedData
                    });
                }
            } catch (error) {
                console.error('获取数据失败:', error);
            }
        },
    },

    reducers: {
        setData(state, { payload }) {
            // 直接返回新的数组数据
            return payload;
        },
    },
};