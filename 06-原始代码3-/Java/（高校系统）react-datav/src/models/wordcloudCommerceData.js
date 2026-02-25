import { getCloudCommerceData } from "../services/index";

export default {
    // 命名空间 (必填)
    namespace: "wordcloudCommerceData",

    // 数据
    state: {
        // Npm:[],
    },


    // 路由监听
    subscriptions: {
        setup({ dispatch, history }) {
            return history.listen((location, action) => {
                // 参数可以直接简写成{pathname}
                if (location.pathname === "/Emergencies") {
                    dispatch({ type: "getCloudCommerceData" });
                }
            });

        },
    },

    // 异步请求
    effects: {
        *getCloudCommerceData({ payload }, { call, put }) {
            const data = yield call(getCloudCommerceData);
            //console.log(data);
            const Data = data.data;
            //console.log(Data);
            const datas = Data.map(item => ({
                name: item.name,
                value: item.value
            }));

            //console.log(datas);
            if (data) {
                yield put({
                    type: "setData",
                    payload: datas,
                });
                //console.log(data);
            } else {
                console.log(`获取数据失败`);
            }
        },
    },

    // 同步操作
    reducers: {
        setData(state, action) {
            return { ...state, ...action.payload };
        },
    },
}; 