import { getRightFourEarthquakeData } from "../services/index";

export default {
    // 命名空间 (必填)
    namespace: "rightFourEarthquakeData",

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
                    dispatch({ type: "getRightFourEarthquakeData" });
                }
            });

        },
    },

    // 异步请求
    effects: {
        *getRightFourEarthquakeData({ payload }, { call, put }) {
            const data = yield call(getRightFourEarthquakeData);
            //console.log(data);
            const Data = data.data;
            //console.log(Data);
            let datas = Data.map((value, index, array) => {
                let arr = [];
                arr.push(
                    array[index].name,
                    array[index].value,
                );
                return arr;
            })
            let finalData = [datas.map(item => item[0]), datas.map(item => parseFloat(item[1], 10))];
            //console.log(datas);
            if (data) {
                yield put({
                    type: "setData",
                    payload: finalData,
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
