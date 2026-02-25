// import { getCenterPageEarthquakeData } from '../services/index';
// export default {
//     // 命名空间 (必填)
//     namespace: 'centerPageEarthquake',

//     // 数据
//     state: {},

//     // 路由监听
//     subscriptions: {
//         setup({ dispatch, history }) {
//             return history.listen((location, action) => {
//                 // 参数可以直接简写成{pathname}
//                 if (location.pathname === '/') {
//                     dispatch({ type: 'getCenterPageEarthquakeData' });
//                 }
//             });
//         },
//     },

//     // 异步请求
//     effects: {
//         *getCenterPageEarthquakeData({ payload }, { call, put }) {
//             const data = yield call(getCenterPageEarthquakeData);
//             // console.log(data.data);
//             const Data = data.data.map(event => {
//                 const normalTime = new Date(event[3]).toLocaleString(); // 使用Date对象将时间字符串转换为正常时间格式
//                 const newData = [...event.slice(0, 3), normalTime, event[4]]; // 将转换后的时间替换原来的时间字符串
//                 newData[0] = typeof newData[0] === 'string' && newData[0].includes('earthquake') ? '甘肃地震' : newData[0];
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




import { getCenterPageEarthquakeData } from '../services/index';
export default {
    namespace: 'centerPageEarthquake',

    state: [],

    subscriptions: {
        setup({ dispatch, history }) {
            return history.listen((location, action) => {
                if (location.pathname === '/') {
                    dispatch({ type: 'getCenterPageEarthquakeData' });
                }
            });
        },
    },

    effects: {
        *getCenterPageEarthquakeData({ payload }, { call, put }) {
            try {
                const response = yield call(getCenterPageEarthquakeData);
                if (response && response.data) {
                    const formattedData = response.data.map(event => [
                        // 如果事件名是 earthquake，转换为"南京师范"
                        event[0] === 'earthquake' ? '南京师范' : event[0],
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