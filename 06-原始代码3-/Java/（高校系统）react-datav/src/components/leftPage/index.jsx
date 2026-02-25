import React, { PureComponent } from 'react';
import { LeftPage, LeftFirstBox, LeftSecondBox, LeftThirdBox, LeftFourthBox } from './style';
import { ModuleTitle } from '../../../style/globalStyledSet';
import Option1 from './charts/Option1';
import LeftTwo from './charts/leftTwo';
import Option3 from './charts/Option3';
import Option4 from './charts/Option4';
import { BorderBox8 } from '@jiaminghi/data-view-react';
import { connect } from 'dva';

class index extends PureComponent {
    constructor(props) {
        super();
        // super(props);
        this.state = {};
    }
    render() {
        //console.log(this);
        const { leftOne, leftTwo, leftThree, leftFour } = this.props;
        return (
            <LeftPage>
                {/* 第一个图表 */}
                <LeftFirstBox>
                    <BorderBox8>
                        <div className='left-first'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>各季度高校舆情事件占比</span>
                            </ModuleTitle>
                            <div className='left-first-content'>
                                <Option1 Data1={leftOne}></Option1>
                            </div>
                        </div>
                    </BorderBox8>
                </LeftFirstBox>

                <LeftSecondBox>
                    <BorderBox8 reverse={true}>
                        <div className='left-second'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>事件本身各时期情感数据</span>
                            </ModuleTitle>
                            <div className='left-second-content'>
                                <LeftTwo Data2={leftTwo}></LeftTwo>
                                {/* <Option2></Option2> */}
                            </div>
                        </div>
                    </BorderBox8>
                </LeftSecondBox>

                <LeftThirdBox>
                    <BorderBox8>
                        <div className='left-third'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>事件利益相关者各时期情感数据</span>
                            </ModuleTitle>
                            <div className='left-third-content'>
                                <Option3 Data3={leftThree}></Option3>
                            </div>
                        </div>
                    </BorderBox8>
                </LeftThirdBox>

                <LeftFourthBox>
                    <BorderBox8 reverse={true}>
                        <div className='left-fourth'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>利益相关者非利益相关者比重</span>
                            </ModuleTitle>
                            <div className='left-fourth-content'>
                                <Option4 Data4={leftFour}></Option4>
                            </div>
                        </div>
                    </BorderBox8>
                </LeftFourthBox>
            </LeftPage>
        )
    }
}
const mapStateToProps = (state) => {
    //console.log(state.leftThreeSingData);
    // console.log(state.leftTwoCovidData[2]);
    //console.log(state.select.selectList[0].event);
    if (state.select.selectList[0].event === "covid") {
        return {
            leftOne: state.leftOneCovidData,
            leftTwo: state.leftTwoCovidData,
            leftThree: state.leftThreeCovidData,
            leftFour: state.leftFourCovidData,
        };
    } else if (state.select.selectList[0].event === "earthquake") {
        return {
            leftOne: state.leftOneEarthquakeData,
            leftTwo: state.leftTwoEarthquakeData,
            leftThree: state.leftThreeEarthquakeData,
            leftFour: state.leftFourEarthquakeData,
        };
    } else if (state.select.selectList[0].event === "sing") {
        return {
            leftOne: state.leftOneSingData,
            leftTwo: state.leftTwoSingData,
            leftThree: state.leftThreeSingData,
            leftFour: state.leftFourSingData,
        };
    } else if (state.select.selectList[0].event === "commerce") {
        return {
            leftOne: state.leftOneCommerceData,
            leftTwo: state.leftTwoCommerceData,
            leftThree: state.leftThreeCommerceData,
            leftFour: state.leftFourCommerceData,
        };
    }
};
const mapStateToDispatch = dispatch => ({});

export default connect(mapStateToProps, mapStateToDispatch)(index);