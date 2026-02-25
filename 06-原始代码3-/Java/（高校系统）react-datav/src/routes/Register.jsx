import React from 'react';

class Register extends React.Component {
  state = {
    username: '',
    password: '',
    confirmPassword: '',
    error: '',
    success: ''
  };

  handleChange = e => {
    this.setState({ [e.target.name]: e.target.value, error: '', success: '' });
  };

  handleSubmit = async e => {
    e.preventDefault();
    const { username, password, confirmPassword } = this.state;
    if (!username || !password || !confirmPassword) {
      this.setState({ error: '请填写所有字段' });
      return;
    }
    if (password !== confirmPassword) {
      this.setState({ error: '两次输入的密码不一致' });
      return;
    }
    try {
      const res = await fetch('http://localhost:5050/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.code === 0) {
        this.setState({ success: '注册成功，正在跳转到登录页...', error: '' });
        setTimeout(() => {
          window.location.hash = '#/login';
        }, 1500);
      } else {
        this.setState({ error: data.message || '注册失败', success: '' });
      }
    } catch (err) {
      this.setState({ error: '网络错误', success: '' });
    }
  };

  render() {
    return (
      <div style={{ maxWidth: 400, margin: '60px auto', padding: 24, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #f0f1f2' }}>
        <h2 style={{ textAlign: 'center' }}>用户注册</h2>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <input
              type="text"
              name="username"
              placeholder="用户名"
              value={this.state.username}
              onChange={this.handleChange}
              style={{ width: '100%', padding: 8 }}
              required
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <input
              type="password"
              name="password"
              placeholder="密码"
              value={this.state.password}
              onChange={this.handleChange}
              style={{ width: '100%', padding: 8 }}
              required
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <input
              type="password"
              name="confirmPassword"
              placeholder="确认密码"
              value={this.state.confirmPassword}
              onChange={this.handleChange}
              style={{ width: '100%', padding: 8 }}
              required
            />
          </div>
          {this.state.error && <div style={{ color: 'red', marginBottom: 12 }}>{this.state.error}</div>}
          {this.state.success && <div style={{ color: 'green', marginBottom: 12 }}>{this.state.success}</div>}
          <button type="submit" style={{ width: '100%', padding: 10, background: '#1890ff', color: '#fff', border: 'none', borderRadius: 4 }}>注册</button>
        </form>
      </div>
    );
  }
}

export default Register; 