// import { getCenterPageSingData } from '../services/index';
// export default {
//     // 命名空间 (必填)
//     namespace: 'centerPageSing',

//     // 数据
//     state: {},

//     // 路由监听
//     subscriptions: {
//         setup({ dispatch, history }) {
//             return history.listen((location, action) => {
//                 // 参数可以直接简写成{pathname}
//                 if (location.pathname === '/') {
//                     dispatch({ type: 'getCenterPageSingData' });
//                 }
//             });
//         },
//     },

//     // 异步请求
//     effects: {

        
//         *getCenterPageSingData({ payload }, { call, put }) {
//             const data = yield call(getCenterPageSingData);
//             // console.log(data.data);
            
//             const Data = data.data.map(event => {
//                 // const normalTime = new Date(event[3]).toLocaleString(); // 使用Date对象将时间字符串转换为正常时间格式
//                 const normalTime = new Date(event.time).toLocaleString();

//                 const newData = [...event.slice(0, 3), normalTime, event[4]]; // 将转换后的时间替换原来的时间字符串
//                 newData[0] = typeof newData[0] === 'string' && newData[0].includes('sing') ? '五月天假唱' : newData[0];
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
//     // reducers: {
//     //     setData(state, action) {
//     //         return { ...state, ...action.payload };
//     //     },
//     // },



//     reducers: {
//         setData(state, action) {
//             return { ...state, comments: action.payload.comments };
//         },
//     }
    
// };




// // import { getCenterPageSingData } from '../services/index';

// // export default {
// //     // 命名空间 (必填)
// //     namespace: 'centerPageSing',

// //     // 数据
// //     state: {
// //         comments: [], // 确保初始状态有 comments
// //     },

// //     // 路由监听
// //     subscriptions: {
// //         setup({ dispatch, history }) {
// //             return history.listen((location, action) => {
// //                 if (location.pathname === '/') {
// //                     dispatch({ type: 'getCenterPageSingData' });
// //                 }
// //             });
// //         },
// //     },

// //     // 异步请求
// //     effects: {
// //         *getCenterPageSingData({ payload }, { call, put }) {
// //             const response = yield call(getCenterPageSingData);

// //             if (!response || !Array.isArray(response.data)) {
// //                 console.error("⚠️ 获取数据失败或数据格式错误:", response);
// //                 return;
// //             }

// //             const Data = response.data.map(event => ({
// //                 ...event, // 保留原有字段
// //                 time: new Date(event.time).toLocaleString(), // 格式化时间
// //                 event: event.event.includes('sing') ? '五月天假唱' : event.event, // 替换 event
// //             }));

// //             yield put({
// //                 type: 'setData',
// //                 payload: { comments: Data }, // 确保 payload 是对象
// //             });
// //         },
// //     },

// //     //同步操作
// //     reducers: {
// //         setData(state, action) {
// //             return { ...state, comments: action.payload.comments };
// //         },
// //     },

    
// // };





import { getCenterPageSingData } from '../services/index';
export default {
    namespace: 'centerPageSing',

    state: [],

    subscriptions: {
        setup({ dispatch, history }) {
            return history.listen((location, action) => {
                if (location.pathname === '/') {
                    dispatch({ type: 'getCenterPageSingData' });
                }
            });
        },
    },

    effects: {
        *getCenterPageSingData({ payload }, { call, put }) {
            try {
                const response = yield call(getCenterPageSingData);
                if (response && response.data) {
                    const formattedData = response.data.map(event => [
                        // 如果事件名是 sing，转换为"华侨大学"
                        event[0] === 'sing' ? '华侨大学' : event[0],
                        event[1],
                        event[2],
                        new Date(event[3]).toLocaleString(),
                        event[4]
                    ]);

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
            return payload;
        },
    },
};