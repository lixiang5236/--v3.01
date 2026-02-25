import { getLeftFourEarthquakeData } from "../services/index";

export default {
    // 命名空间 (必填)
    namespace: "leftFourEarthquakeData",

    // 数据
    state: {
        // Npm:[],
    },


    // 路由监听
    subscriptions: {
        setup({ dispatch, history }) {
            return history.listen((location, action) => {
                // 参数可以直接简写成{pathname}
                if (location.pathname === "/") {
                    dispatch({ type: "getLeftFourEarthquakeData" });
                }
            });

        },
    },

    // 异步请求
    effects: {
        *getLeftFourEarthquakeData({ payload }, { call, put }) {
            const data = yield call(getLeftFourEarthquakeData);
            // console.log(data);
            const Data = data.data;
            //console.log(Data);
            let datas = Data.map((value, index, array) => {
                let arr = [];
                arr.push(
                    Number(array[index].value),
                );
                return arr;
            })
            //console.log(datas);
            if (data) {
                yield put({
                    type: "setData",
                    payload: datas,
                });
                // console.log(data);
            } else {
                console.log(`获取数据失败`);
            }
        },
    },

    // 同步操作
    reducers: {
        setData(state, action) {
            // console.log('state:', state);
            // console.log('action:', action);
            return { ...state, ...action.payload };
        },
    },
};
