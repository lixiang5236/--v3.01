import { getMapEarthquakeData } from "../services/index";

export default {
    // 命名空间 (必填)
    namespace: "mapEarthquakeData",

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
                    dispatch({ type: "getMapEarthquakeData" });
                }
            });

        },
    },

    // 异步请求
    effects: {
        *getMapEarthquakeData({ payload }, { call, put }) {
            const data = yield call(getMapEarthquakeData);
            // console.log(data);
            const Data = data.data;
            //console.log(Data);
            let datas = Data.map((value) => {
                return {
                    name: value.name,
                    value: Number(value.value)
                };
            });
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