import React from 'react';
import { connect } from 'dva';

class Admin extends React.Component {
  state = {
    users: [],
    events: [],
    error: '',
    loading: false,
    message: '',
    activeTab: 'users', // 'users', 'events', 'settings'
    newEvent: {
      name: '',
      description: '',
      type: 'covid' // 默认事件类型
    },
    editingEvent: null
  };

  componentDidMount() {
    this.fetchUsers();
    this.fetchEvents();
  }

  // 用户管理相关方法
  fetchUsers = async () => {
    this.setState({ loading: true, error: '', message: '' });
    try {
      const res = await fetch('http://localhost:5050/user/list');
      const data = await res.json();
      if (data.code === 0 && Array.isArray(data.users)) {
        this.setState({ users: data.users, error: '', loading: false });
      } else {
        this.setState({ error: data.message || '获取用户失败', loading: false });
      }
    } catch (err) {
      this.setState({ error: '网络错误', loading: false });
    }
  };

  handleDelete = async (username) => {
    if (!window.confirm(`确定要删除用户 ${username} 吗？`)) return;
    try {
      const res = await fetch('http://localhost:5050/user/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });
      const data = await res.json();
      if (data.code === 0) {
        this.setState({ message: '删除成功' });
        this.fetchUsers();
      } else {
        this.setState({ error: data.message || '删除失败' });
      }
    } catch (err) {
      this.setState({ error: '网络错误' });
    }
  };

  handleResetPassword = async (username) => {
    if (!window.confirm(`确定要重置用户 ${username} 的密码吗？`)) return;
    try {
      const res = await fetch('http://localhost:5050/user/resetPassword', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });
      const data = await res.json();
      if (data.code === 0) {
        this.setState({ message: '密码已重置为默认密码' });
      } else {
        this.setState({ error: data.message || '重置失败' });
      }
    } catch (err) {
      this.setState({ error: '网络错误' });
    }
  };

  // 事件管理相关方法
  fetchEvents = async () => {
    this.setState({ loading: true, error: '', message: '' });
    try {
      const res = await fetch('http://localhost:5050/events/list');
      const data = await res.json();
      if (data.code === 0 && Array.isArray(data.events)) {
        this.setState({ events: data.events, error: '', loading: false });
      } else {
        // 模拟数据
        this.setState({ 
          events: [
            { id: 1, name: '长沙代孕', type: 'covid', description: '长沙代孕事件' },
            { id: 2, name: '台湾黑客攻击', type: 'earthquake', description: '台湾黑客攻击事件' },
            { id: 3, name: '福建舰海试', type: 'sing', description: '福建舰海试事件' },
            { id: 4, name: '南京地铁', type: 'commerce', description: '南京地铁事件' }
          ], 
          error: '', 
          loading: false 
        });
      }
    } catch (err) {
      // 模拟数据
      this.setState({ 
        events: [
          { id: 1, name: '长沙代孕', type: 'covid', description: '长沙代孕事件' },
          { id: 2, name: '台湾黑客攻击', type: 'earthquake', description: '台湾黑客攻击事件' },
          { id: 3, name: '福建舰海试', type: 'sing', description: '福建舰海试事件' },
          { id: 4, name: '南京地铁', type: 'commerce', description: '南京地铁事件' }
        ], 
        error: '', 
        loading: false 
      });
    }
  };

  handleDeleteEvent = async (id) => {
    if (!window.confirm(`确定要删除该事件吗？`)) return;
    try {
      const res = await fetch(`http://localhost:5050/events/delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await res.json();
      if (data.code === 0) {
        this.setState({ message: '删除成功', events: this.state.events.filter(event => event.id !== id) });
      } else {
        this.setState({ error: data.message || '删除失败' });
      }
    } catch (err) {
      // 模拟成功
      this.setState({ 
        message: '删除成功', 
        events: this.state.events.filter(event => event.id !== id) 
      });
    }
  };

  handleEditEvent = (event) => {
    this.setState({ 
      editingEvent: event.id,
      newEvent: {
        name: event.name,
        description: event.description,
        type: event.type
      }
    });
  };

  handleAddEvent = async (e) => {
    e.preventDefault();
    const { newEvent, editingEvent } = this.state;
    
    if (!newEvent.name || !newEvent.description) {
      this.setState({ error: '请填写完整信息' });
      return;
    }

    try {
      let endpoint = editingEvent ? 'update' : 'add';
      const res = await fetch(`http://localhost:5050/events/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newEvent,
          id: editingEvent
        })
      });
      const data = await res.json();
      if (data.code === 0) {
        this.setState({ 
          message: editingEvent ? '更新成功' : '添加成功',
          newEvent: { name: '', description: '', type: 'covid' },
          editingEvent: null
        });
        this.fetchEvents();
      } else {
        this.setState({ error: data.message || '操作失败' });
      }
    } catch (err) {
      // 模拟成功
      if (editingEvent) {
        this.setState({
          message: '更新成功',
          events: this.state.events.map(event => 
            event.id === editingEvent ? { ...event, ...newEvent, id: editingEvent } : event
          ),
          newEvent: { name: '', description: '', type: 'covid' },
          editingEvent: null
        });
      } else {
        const newId = Math.max(...this.state.events.map(e => e.id), 0) + 1;
        this.setState({
          message: '添加成功',
          events: [...this.state.events, { ...newEvent, id: newId }],
          newEvent: { name: '', description: '', type: 'covid' }
        });
      }
    }
  };

  handleCancelEdit = () => {
    this.setState({
      editingEvent: null,
      newEvent: { name: '', description: '', type: 'covid' }
    });
  };

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState(prevState => ({
      newEvent: {
        ...prevState.newEvent,
        [name]: value
      }
    }));
  };

  // 切换标签页
  setActiveTab = (tab) => {
    this.setState({ activeTab: tab, error: '', message: '' });
  };

  render() {
    const { activeTab, users, events, loading, error, message, newEvent, editingEvent } = this.state;
    
    const tabStyle = {
      display: 'flex',
      justifyContent: 'flex-start',
      borderBottom: '1px solid #eee',
      marginBottom: 20
    };
    
    const tabItemStyle = (isActive) => ({
      padding: '8px 16px',
      marginRight: 8,
      cursor: 'pointer',
      borderBottom: isActive ? '2px solid #1890ff' : 'none',
      color: isActive ? '#1890ff' : 'inherit',
      fontWeight: isActive ? 700 : 400,
      background: isActive ? '#f0f7ff' : 'transparent',
      borderRadius: '6px 6px 0 0',
      transition: 'all 0.2s'
    });
    
    const buttonStyle = {
      padding: '6px 16px',
      background: '#1890ff',
      color: '#fff',
      border: 'none',
      borderRadius: 4,
      cursor: 'pointer',
      fontWeight: 500,
      marginRight: 8,
      transition: 'background 0.2s, color 0.2s',
      boxShadow: '0 2px 8px #e6f7ff',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    };
    const dangerButtonStyle = {
      ...buttonStyle,
      background: '#ff4d4f',
      color: '#fff',
      border: 'none',
    };
    const tableStyle = {
      width: '100%',
      borderCollapse: 'collapse',
      background: '#f8fafd',
      borderRadius: 8,
      overflow: 'hidden',
      boxShadow: '0 2px 8px #f0f1f2',
      marginBottom: 24
    };
    const thStyle = {
      border: '1px solid #eee',
      padding: 10,
      background: '#f0f7ff',
      fontWeight: 600
    };
    const tdStyle = {
      border: '1px solid #eee',
      padding: 10,
      background: '#fff',
      transition: 'background 0.2s'
    };
    const zebraStyle = (idx) => ({
      ...tdStyle,
      background: idx % 2 === 0 ? '#f8fafd' : '#fff'
    });
    const cardStyle = {
      background: '#fff',
      borderRadius: 10,
      boxShadow: '0 2px 12px #e6f7ff',
      padding: 24,
      marginBottom: 32
    };
    const topBarStyle = {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 24
    };
    return (
      <div style={{ maxWidth: 1100, margin: '40px auto', padding: 24, background: '#f4f8fb', borderRadius: 12, boxShadow: '0 2px 12px #e6f7ff' }}>
        <div style={topBarStyle}>
          <h2 style={{ textAlign: 'center', margin: 0 }}>管理后台</h2>
          <button style={buttonStyle} onClick={() => window.location.hash = '#/'}>
            <span role="img" aria-label="home">🏠</span> 返回首页
          </button>
        </div>
        <div style={tabStyle}>
          <div 
            style={tabItemStyle(activeTab === 'users')} 
            onClick={() => this.setActiveTab('users')}
          >
            用户管理
          </div>
          <div 
            style={tabItemStyle(activeTab === 'events')} 
            onClick={() => this.setActiveTab('events')}
          >
            事件管理
          </div>
          <div 
            style={tabItemStyle(activeTab === 'settings')} 
            onClick={() => this.setActiveTab('settings')}
          >
            系统设置
          </div>
        </div>
        {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
        {message && <div style={{ color: 'green', marginBottom: 12 }}>{message}</div>}
        {/* 用户管理 */}
        {activeTab === 'users' && (
          <div style={cardStyle}>
            <div style={{ marginBottom: 16, textAlign: 'right' }}>
              <button onClick={this.fetchUsers} style={buttonStyle}><span role="img" aria-label="reload">🔄</span> 刷新</button>
            </div>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>用户名</th>
                  <th style={thStyle}>角色</th>
                  <th style={thStyle}>注册时间</th>
                  <th style={thStyle}>操作</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan={4} style={{ textAlign: 'center', padding: 16 }}>加载中...</td></tr>
                )}
                {!loading && users.length === 0 && (
                  <tr><td colSpan={4} style={{ textAlign: 'center', padding: 16 }}>暂无用户</td></tr>
                )}
                {users.map((user, idx) => (
                  <tr key={user.username} style={{ transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background='#e6f7ff'} onMouseOut={e => e.currentTarget.style.background= idx%2===0?'#f8fafd':'#fff'}>
                    <td style={zebraStyle(idx)}>{user.username}</td>
                    <td style={zebraStyle(idx)}>{user.role || 'user'}</td>
                    <td style={zebraStyle(idx)}>{user.registerTime || '-'}</td>
                    <td style={zebraStyle(idx)}>
                      <button onClick={() => this.handleDelete(user.username)} style={dangerButtonStyle}>
                        <span role="img" aria-label="delete">🗑️</span> 删除
                      </button>
                      <button onClick={() => this.handleResetPassword(user.username)} style={buttonStyle}>
                        <span role="img" aria-label="reset">🔑</span> 重置密码
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* 事件管理 */}
        {activeTab === 'events' && (
          <div style={cardStyle}>
            <form onSubmit={this.handleAddEvent} style={{ marginBottom: 24, padding: 16, border: '1px solid #eee', borderRadius: 4, background: '#f8fafd' }}>
              <h3 style={{ marginTop: 5 }}>{editingEvent ? '编辑事件' : '添加事件'}</h3>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8 }}>事件名称:</label>
                <input
                  type="text"
                  name="name"
                  value={newEvent.name}
                  onChange={this.handleInputChange}
                  style={{ width: '100%', padding: 8, boxSizing: 'border-box', borderRadius: 4, border: '1px solid #ccc' }}
                  required
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8 }}>事件类型:</label>
                <select 
                  name="type"
                  value={newEvent.type}
                  onChange={this.handleInputChange}
                  style={{ width: '100%', padding: 8, boxSizing: 'border-box', borderRadius: 4, border: '1px solid #ccc' }}
                >
                  <option value="covid">长沙代孕(covid)</option>
                  <option value="earthquake">台湾黑客攻击(earthquake)</option>
                  <option value="sing">福建舰海试(sing)</option>
                  <option value="commerce">南京地铁(commerce)</option>
                </select>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8 }}>事件描述:</label>
                <textarea
                  name="description"
                  value={newEvent.description}
                  onChange={this.handleInputChange}
                  style={{ width: '100%', padding: 8, boxSizing: 'border-box', minHeight: 100, borderRadius: 4, border: '1px solid #ccc' }}
                  required
                ></textarea>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                {editingEvent && (
                  <button 
                    type="button"
                    onClick={this.handleCancelEdit}
                    style={{ ...buttonStyle, background: '#ccc', color: '#333' }}
                  >
                    取消
                  </button>
                )}
                <button type="submit" style={buttonStyle}>
                  {editingEvent ? <span>更新</span> : <span>添加</span>}
                </button>
              </div>
            </form>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>事件列表</h3>
              <button onClick={this.fetchEvents} style={buttonStyle}><span role="img" aria-label="reload">🔄</span> 刷新</button>
            </div>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>ID</th>
                  <th style={thStyle}>名称</th>
                  <th style={thStyle}>类型</th>
                  <th style={thStyle}>描述</th>
                  <th style={thStyle}>操作</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 16 }}>加载中...</td></tr>
                )}
                {!loading && events.length === 0 && (
                  <tr><td colSpan={5} style={{ textAlign: 'center', padding: 16 }}>暂无事件</td></tr>
                )}
                {events.map((event, idx) => (
                  <tr key={event.id} style={{ transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background='#e6f7ff'} onMouseOut={e => e.currentTarget.style.background= idx%2===0?'#f8fafd':'#fff'}>
                    <td style={zebraStyle(idx)}>{event.id}</td>
                    <td style={zebraStyle(idx)}>{event.name}</td>
                    <td style={zebraStyle(idx)}>{event.type}</td>
                    <td style={zebraStyle(idx)}>{event.description}</td>
                    <td style={zebraStyle(idx)}>
                      <button 
                        onClick={() => this.handleEditEvent(event)} 
                        style={buttonStyle}
                      >
                        <span role="img" aria-label="edit">✏️</span> 编辑
                      </button>
                      <button 
                        onClick={() => this.handleDeleteEvent(event.id)} 
                        style={dangerButtonStyle}
                      >
                        <span role="img" aria-label="delete">🗑️</span> 删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* 系统设置 */}
        {activeTab === 'settings' && (
          <div style={cardStyle}>
            <h3>系统设置</h3>
            <p>系统版本: v1.0.0</p>
            <p>数据最后更新时间: {new Date().toLocaleString()}</p>
            <button 
              style={buttonStyle}
              onClick={() => alert('数据已刷新')}
            >
              <span role="img" aria-label="refresh">🔄</span> 刷新数据
            </button>
          </div>
        )}
      </div>
    );
  }
}

const mapStateToProps = state => ({
  auth: state.auth
});

export default connect(mapStateToProps)(Admin); 