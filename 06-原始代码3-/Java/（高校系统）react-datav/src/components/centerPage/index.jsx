import React, { PureComponent } from 'react';
import { CenterPage, CenterFirstBox, CenterSecondBox, Box } from './style';
import { ModuleTitle } from '../../../style/globalStyledSet';
import { BorderBox1, BorderBox13, BorderBox8 } from '@jiaminghi/data-view-react';
import Option from './charts/Option';
import Option1 from './charts/Option1';
import { connect } from 'dva';
import 'echarts/map/js/china';
//import CenterPage from '../../models/centerPage';

export const action = "";

class index extends PureComponent {
    constructor(props) {
        // super();
        super(props);
        this.state = {
            eve: "长沙代孕"
        };
    }

    changeSelectList1 = (event) => {
        const currentSelectList = {
            event: "covid"
        }
        this.props.dispatch({
            type: "select/updateList",
            payload: currentSelectList
        })
        this.setState({
            eve: "长沙代孕"
        })

        // console.log(this.props.selectList);
    }
    changeSelectList2 = (event) => {
        const currentSelectList = {
            event: "earthquake"
        }
        this.props.dispatch({
            type: "select/updateList",
            payload: currentSelectList
        })
        this.setState({
            eve: "台湾黑客攻击"
        })
        // console.log(this.props.selectList);
    }
    changeSelectList3 = (event) => {
        const currentSelectList = {
            event: "sing"
        }
        this.props.dispatch({
            type: "select/updateList",
            payload: currentSelectList
        })
        this.setState({
            eve: "福建舰海试"
        })
        // console.log(this.props.selectList);
    }
    changeSelectList4 = (event) => {
        const currentSelectList = {
            event: "commerce"
        }
        this.props.dispatch({
            type: "select/updateList",
            payload: currentSelectList
        })
        this.setState({
            eve: "南京地铁"
        })

    }
    render() {

        const { option, mapData } = this.props;


        return (
            <CenterPage>
                <CenterFirstBox>
                    <BorderBox1 className='left-top-borderBox1'>
                        <div className='center-first'>
                            <div className="img" style={{ overflow: 'hidden' }}>
                                {/* <img
                                    alt='数据人'
                                    className='people-gif'
                                    src={require('../../assets/people.png')}
                                    style={{ width: '100%', height: 'auto' }}
                                /> */}
                                <Option1 mapData={mapData}></Option1>

                            </div>
                            {/* <ModuleTitle>
                                <span>大图一</span>
                            </ModuleTitle> */}

                            <div className='left-first-content'>
                                <ul>
                                    <li>
                                        <ModuleTitle>
                                            {/* <span role="img" aria-label='' className="iconfont">&#59281;</span> */}

                                            <div id="neon-a">
                                                <BorderBox8 >
                                                    <button
                                                        className='one a'
                                                        onClick={this.changeSelectList1}>
                                                        长沙代孕
                                                    </button>
                                                </BorderBox8>
                                            </div>

                                            {/* <div className='show'>1234 人</div> */}
                                        </ModuleTitle>
                                    </li>
                                    <li>
                                        <ModuleTitle>
                                            {/* <span role="img" aria-label='' className="iconfont">&#59281;</span> */}
                                            <div id="neon-a">
                                                <BorderBox8>
                                                    <button className='one a' onClick={this.changeSelectList2}>
                                                        台湾黑客攻击
                                                    </button>
                                                </BorderBox8>
                                            </div>
                                            {/* <div className='show'>1234 人</div> */}
                                        </ModuleTitle>
                                    </li>
                                    <li>
                                        <ModuleTitle>
                                            {/* <span role="img" aria-label='' className="iconfont">&#59281;</span> */}
                                            <div id="neon-a">
                                                <BorderBox8>
                                                    <button className='one a' onClick={this.changeSelectList3}>
                                                        福建舰海试
                                                    </button>
                                                </BorderBox8>
                                            </div>
                                            {/* <div className='show'>1234 人</div> */}
                                        </ModuleTitle>
                                    </li>
                                    <li>
                                        <ModuleTitle>
                                            {/* <span role="img" aria-label='' className="iconfont">&#59281;</span> */}
                                            <div id="neon-a">
                                                <BorderBox8>
                                                    <button className='one a' onClick={this.changeSelectList4}>
                                                        南京地铁
                                                    </button>
                                                </BorderBox8>
                                            </div>
                                            {/* <div className='show'>1234 人</div> */}
                                        </ModuleTitle>
                                    </li>
                                </ul>

                            </div>
                            <div className='second-content'>
                                <ModuleTitle>
                                    <div className='show'>
                                        {this.state.eve}
                                    </div>
                                </ModuleTitle>
                            </div>

                        </div>
                    </BorderBox1>
                </CenterFirstBox>
                <Box></Box>
                <CenterSecondBox>
                    <BorderBox13 className='left-bottom-borderBox13'>
                        <div className='center-second'>
                            <ModuleTitle>
                                <i className='iconfont'>&#xe88e;</i>
                                <span>网民评论</span>
                                <Option option={option}></Option>
                                {/* <Option></Option> */}
                            </ModuleTitle>
                        </div>
                    </BorderBox13>
                </CenterSecondBox>
            </CenterPage>
        )

    }
}


const mapStateToProps = state => {
    // console.log(state.select.selectList[0]);
    // console.log(state.centerPage);
    console.log("Redux State:", state); // 打印整个 Redux 状态

    // console.log("state.select:", state.select); // 打印 state.select
    if (state.select.selectList[0].event === "covid") {
        return {
            mapData: state.mapCovidData,
            option: state.centerPageCovid,
            selectList: state.select.selectList[0],
        };
    } else if (state.select.selectList[0].event === "earthquake") {
        return {
            mapData: state.mapEarthquakeData,
            option: state.centerPageEarthquake,
            selectList: state.select.selectList[0],
        };
    } else if (state.select.selectList[0].event === "sing") {
        return {
            mapData: state.mapSingData,
            option: state.centerPageSing,
            selectList: state.select.selectList[0],
        };
    } else if (state.select.selectList[0].event === "commerce") {
        return {
            mapData: state.mapCommerceData,
            option: state.centerPageCommerce,
            selectList: state.select.selectList[0],
        };
    }
};


const mapStateToDispatch = dispatch => ({});

export default connect(mapStateToProps, mapStateToDispatch)(index);