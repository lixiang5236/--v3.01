export default {
    namespace: 'auth',
    state: {
      isAuthenticated: false,
    },
    reducers: {
      setAuth(state, { payload }) {
        return { ...state, isAuthenticated: payload };
      },
    },
    effects: {
      *login({ payload }, { put }) {
        const { username, password } = payload;
        if (username === 'admin' && password === 'admin') {
          // 使用 sessionStorage 替代 localStorage
          sessionStorage.setItem('isAuthenticated', 'true');
          yield put({ type: 'setAuth', payload: true });
          return true;
        }
        return false;
      },
      *logout(_, { put }) {
        // 清除所有存储
        sessionStorage.clear();
        localStorage.clear();
        yield put({ type: 'setAuth', payload: false });
      },
    },
    subscriptions: {
      setup({ history }) {
        return history.listen(({ pathname }) => {
          // 使用 sessionStorage 检查登录状态
          if (pathname !== '/login' && !sessionStorage.getItem('isAuthenticated')) {
            history.replace('/login');
          }
        });
      },
    },
  };