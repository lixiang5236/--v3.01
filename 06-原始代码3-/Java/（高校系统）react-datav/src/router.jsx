import React, { Fragment } from "react";
import { Router, Route, Switch, Redirect } from 'dva/router';
import IndexPage from './routes/IndexPage.jsx';
import Login from './routes/Login.jsx';
import { Iconstyle } from "./assets/icon/iconfont";
import { Globalstyle } from "../style/global.js";
import Emergencies from './routes/Emergencies'
import Control from './routes/Control.jsx'
import Admin from './routes/Admin.jsx'
import RiskAdvice from './routes/RiskAdvice/RiskAdvice';// 引入新页面
import Dialogue from './routes/Dialogue.jsx'; // 新增对话分析路由
// 修改路由守卫组件
const PrivateRoute = ({ component: Component, ...rest }) => {
  // 每次进入路由时强制检查 session storage 而不是 local storage
  const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true';

  return (
    <Route
      {...rest}
      render={props =>
        isAuthenticated ? (
          <Component {...props} />
        ) : (
          <Redirect
            to={{
              pathname: "/login",
              state: { from: props.location }
            }}
          />
        )
      }
    />
  );
};

// 添加管理员路由守卫
const AdminRoute = ({ component: Component, ...rest }) => {
  const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true';
  const isAdmin = sessionStorage.getItem('userRole') === 'admin';

  return (
    <Route
      {...rest}
      render={props =>
        isAuthenticated && isAdmin ? (
          <Component {...props} />
        ) : (
          <Redirect
            to={{
              pathname: isAuthenticated ? "/" : "/login",
              state: { from: props.location }
            }}
          />
        )
      }
    />
  );
};

function RouterConfig({ history }) {
  // 在路由配置初始化时清除所有存储
  //sessionStorage.clear();
  //localStorage.clear();

  const route = () => {
    return (
      <Fragment>
        <Iconstyle></Iconstyle>
        <Globalstyle></Globalstyle>
        <Switch>
          <Route path="/login" component={Login} />
          <PrivateRoute path="/" exact component={IndexPage} />
          <PrivateRoute path="/Emergencies" component={Emergencies} />
          <PrivateRoute path="/Control" component={Control} />
          <PrivateRoute path="/risk" component={RiskAdvice} />
          <PrivateRoute path="/dialogue" component={Dialogue} />  {/* 新增对话分析路由 */}
          <AdminRoute path="/admin" component={Admin} />
          <Redirect to="/" />
        </Switch>
      </Fragment>
    );
  };
  return <Router history={history}>{route()}</Router>;
}

export default RouterConfig;
