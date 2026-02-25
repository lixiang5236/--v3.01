import { getRightThreeEarthquakeData } from "../services/index";

export default {
    // 命名空间 (必填)
    namespace: "rightThreeEarthquakeData",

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
                    dispatch({ type: "getRightThreeEarthquakeData" });
                }
            });

        },
    },

    // 异步请求
    effects: {
        *getRightThreeEarthquakeData({ payload }, { call, put }) {
            const data = yield call(getRightThreeEarthquakeData);
            // console.log(data);
            const Data = data.data;
            //console.log(Data);
            let datas = Data.map((value, index, array) => {
                let arr = [];
                arr.push(
                    array[index].name,
                    array[index].value,
                    array[index].event,
                );
                return arr;
            })
            const firstElements = datas.map(item => item[0]);
            const secondElements = datas.map(item => item[1]).map(item => JSON.parse(item));
            const thirdElements = datas.map(item => item[2]).shift();
            const combinedArray = [firstElements, secondElements, thirdElements];
            // console.log(firstElements);
            // console.log(secondElements);
            //console.log(combinedArray);
            // console.log(datas);
            if (data) {
                yield put({
                    type: "setData",
                    payload: combinedArray,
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