import { getEdgesData } from "../services/index";

export default {
    // 命名空间 (必填)
    namespace: "edgesData",

    // 数据
    state: {
        // Npm:[],
    },


    // 路由监听
    subscriptions: {
        setup({ dispatch, history }) {
            return history.listen((location, action) => {
                // 参数可以直接简写成{pathname}
                if (location.pathname === "/Control") {
                    dispatch({ type: "getEdgesData" });
                }
            });

        },
    },

    // 异步请求
    effects: {
        *getEdgesData({ payload }, { call, put }) {
            const data = yield call(getEdgesData);
            // console.log(data);
            const Data = data.data;

            if (data) {
                yield put({
                    type: "setData",
                    payload: Data,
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