import React, { PureComponent, Fragment } from 'react';
import { formatTime } from '../../utils';
import { TopBox, TimeBox, NavBox } from './style';
import { NavLink } from 'dva/router';
import { Decoration5 } from '@jiaminghi/data-view-react';

class Index extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            title: '助力政务舆情监测与应急决策系统',
            timeStr: '',
            weekday: [
                '星期日',
                '星期一',
                '星期二',
                '星期三',
                '星期四',
                '星期五',
                '星期六',
            ],
            isAdmin: false
        };
        this.timer = null; // 计时器
    }

    // 设置时间（每秒更新一次）
    updateTime = () => {
        let dateYear = formatTime(new Date(), 'yyyy-MM-dd');
        let dateDay = formatTime(new Date(), 'HH:mm:ss'); // 修正时间格式
        let dateWeek = this.state.weekday[new Date().getDay()];
        this.setState({
            timeStr: `${dateYear} | ${dateDay} ${dateWeek}`,
        });
    };

    componentDidMount() {
        this.updateTime(); // 初始化时间
        this.timer = setInterval(this.updateTime, 1000); // 每秒更新

        // 检查用户角色
        const userRole = sessionStorage.getItem('userRole');
        this.setState({ isAdmin: userRole === 'admin' });
    }

    componentWillUnmount() {
        clearInterval(this.timer); // 组件卸载时清除计时器，防止内存泄漏
    }

    // 退出登录
    handleLogout = () => {
        if (window.confirm('确认退出登录吗？')) {
            sessionStorage.clear();
            window.location.hash = '#/login';
        }
    };

    render() {
        const { title, timeStr, isAdmin } = this.state;
        return (
            <Fragment>
                <TopBox>
                    <div className='top-box'>
                        <NavBox>
                            <div className='nav'>
                              <div className='items'>
                                <NavLink className='a' activeClassName='aa' to="/">
                                  舆情分析
                                </NavLink>
                                <NavLink className='a' activeClassName='aa' to="/Emergencies">
                                  事件概览
                                </NavLink>
                                <NavLink className='a' activeClassName='aa' to="/Control">
                                  舆情图谱
                                </NavLink>
                                <NavLink className='a' activeClassName='aa' to="/dialogue">
                                  对话分析
                                </NavLink>
                                <NavLink className='a' activeClassName='aa' to="/risk">
                                  舆情管控
                                </NavLink>
                                {isAdmin && (
                                  <NavLink className='a' activeClassName='aa' to="/admin">
                                    管理后台
                                  </NavLink>
                                )}
                              </div>
                            </div>
                            <div className='user-info'>
                                <span>{sessionStorage.getItem('username') || '用户'}</span>
                                <button
                                    onClick={this.handleLogout}
                                    style={{
                                        marginLeft: 10,
                                        background: 'transparent',
                                        border: '1px solid #fff',
                                        color: '#fff',
                                        padding: '2px 8px',
                                        borderRadius: 4,
                                        cursor: 'pointer'
                                    }}
                                >
                                    退出
                                </button>
                            </div>
                        </NavBox>
                        <div className='title-box'>
                            <div className='title'>
                                <span className='title-text'>{title}</span>
                                <Decoration5
                                    className='title-bototm top_decoration6'
                                    reverse={true}
                                    color={['#8470FF', '#67a1e5']}
                                />
                            </div>
                        </div>
                        <TimeBox>
                            <h3>{timeStr}</h3> {/* 直接渲染实时更新的时间 */}
                        </TimeBox>
                    </div>
                </TopBox>
            </Fragment>
        );
    }
}

export default Index;
