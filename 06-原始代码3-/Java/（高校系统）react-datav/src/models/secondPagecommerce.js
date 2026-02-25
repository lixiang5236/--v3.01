import { getSecondPageCommerceData } from '../services/index';

export default {
    namespace: 'secondPagecommerce',
    
    state: [],

    subscriptions: {
        setup({ dispatch, history }) {
            return history.listen(({ pathname }) => {
                if (pathname === '/secondPage') {
                    console.log('Triggering data fetch'); // 添加日志
                    dispatch({ type: 'getSecondPageCommerceData' });
                }
            });
        },
    },

    effects: {
        *getSecondPageCommerceData({ payload }, { call, put }) {
            try {
                console.log('Fetching data...'); // 添加日志
                const response = yield call(getSecondPageCommerceData);
                console.log('Data received:', response); // 添加日志
                
                if (response && response.data) {
                    yield put({
                        type: 'setData',
                        payload: response.data
                    });
                }
            } catch (error) {
                console.error('Data fetch failed:', error);
            }
        },
    },

    reducers: {
        setData(state, { payload }) {
            console.log('Updating state with:', payload); // 添加日志
            return payload;
        },
    },
};