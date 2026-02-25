import React, { useState, useEffect } from 'react';
import { connect } from 'dva';
import { routerRedux } from 'dva/router';
import styles from './Login.less';

const Login = ({ dispatch, auth }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showModal, setShowModal] = useState(false);

  // 组件加载时清除登录状态
  useEffect(() => {
    sessionStorage.clear();
    localStorage.removeItem('isAuthenticated');
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setErrorMessage('登录成功！');
      // 使用 sessionStorage 存储登录状态
      sessionStorage.setItem('isAuthenticated', 'true');
      sessionStorage.setItem('userRole', 'admin');
      sessionStorage.setItem('username', username);
      setTimeout(() => {
        dispatch(routerRedux.push('/'));
      }, 1000);
    } else {
      try {
        const res = await fetch('http://localhost:5050/user/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (data.code === "00000") {
          setErrorMessage('登录成功！');
          sessionStorage.setItem('isAuthenticated', 'true');
          sessionStorage.setItem('userRole', 'user');  // 默认 role
          sessionStorage.setItem('username', username);
          sessionStorage.setItem('token', data.data.accessToken);  // 可选
          setTimeout(() => {
            dispatch(routerRedux.push('/'));
          }, 1000);
        } else {
          // 👇 修改这里的字段：从 message 改为 msg
          setErrorMessage(data.msg || '用户名或密码错误！');
        }

      } catch (err) {
        setErrorMessage('网络错误，请稍后再试！');
      }
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // 保存主题设置到 localStorage
    localStorage.setItem('theme', isDarkMode ? 'light' : 'dark');
  };

  const showForgotPassword = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  // 阻止模态框内点击事件冒泡
  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  return (
    <div className={`${styles.body} ${isDarkMode ? styles.darkMode : styles.lightMode}`}>
      <div className={styles.themeSwitch}>
        <button className={styles.themeSwitchBtn} onClick={toggleTheme}>
          <span className={styles.themeIcon} role="img" aria-label="sun">☀️</span>
          <span className={styles.themeIcon} role="img" aria-label="moon">🌙</span>
          <span className={styles.switchSlider}></span>
        </button>
      </div>

      <div className={styles.loginContainer}>
        <h2 className={styles.loginTitle}>面向社会舆情的</h2>
        <h2 className={styles.loginTitle}>事件概述与知识图谱</h2>
        <form onSubmit={handleLogin}>
          <div className={styles.inputGroup}>
            <input
              type="text"
              placeholder="用户名"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <input
              type="password"
              placeholder="密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className={styles.rememberForgot}>
            <label>
              <input
                type="checkbox"
                onChange={(e) => {
                  if (e.target.checked) {
                    localStorage.setItem('rememberedUsername', username);
                  } else {
                    localStorage.removeItem('rememberedUsername');
                  }
                }}
              />
              记住密码
            </label>
            <button
              className={styles.forgotBtn}
              onClick={showForgotPassword}
              type="button"
            >
              忘记密码？
            </button>
          </div>
          <div className={styles.errorMessage} style={{
            color: errorMessage === '登录成功！' ? '#52c41a' : '#ff4d4f'
          }}>
            {errorMessage}
          </div>
          <button type="submit" className={styles.loginBtn}>登 录</button>
        </form>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          {/* 注册相关功能已移除 */}
        </div>
      </div>

      {showModal && (
        <div className={styles.modalBackdrop} onClick={closeModal}>
          <div className={styles.modal} onClick={stopPropagation}>
            <p>请联系管理员重置密码</p>
            <button className={styles.modalClose} onClick={closeModal}>确定</button>
          </div>
        </div>
      )}
    </div>
  );
};

// 连接组件到 dva store
export default connect(({ auth }) => ({
  auth
}))(Login);
