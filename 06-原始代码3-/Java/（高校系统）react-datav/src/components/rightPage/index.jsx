import React, { PureComponent } from 'react';
import { RightPage, RightFirstBox, RightSecondBox, RightThirdBox, RightFourthBox } from './style';
import { ModuleTitle } from '../../../style/globalStyledSet';
import Option1 from './charts/Option1';
import Option2 from './charts/Option2';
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
        const { rightOne, rightTwo, rightThree, rightFour } = this.props;
        return (
            <RightPage>
                {/* 第一个图表 */}
                <RightFirstBox>
                    <BorderBox8>
                        <div className='right-first'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>事件本身各类情绪占比</span>
                            </ModuleTitle>
                            <div className='right-first-content'>
                                <Option1 Data1={rightOne}></Option1>
                            </div>
                        </div>
                    </BorderBox8>
                </RightFirstBox>

                <RightSecondBox>
                    <BorderBox8 reverse={true}>
                        <div className='right-second'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>四省市积极消极中性情绪占比</span>
                            </ModuleTitle>
                            <div className='right-second-content'>
                                <Option2 Data2={rightTwo}></Option2>
                            </div>
                        </div>
                    </BorderBox8>
                </RightSecondBox>

                <RightThirdBox>
                    <BorderBox8>
                        <div className='right-third'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>地理位置统计top1情绪占比时空演化</span>
                            </ModuleTitle>
                            <div className='right-third-content'>
                                <Option3 Data3={rightThree}></Option3>
                            </div>
                        </div>
                    </BorderBox8>
                </RightThirdBox>

                <RightFourthBox>
                    <BorderBox8 reverse={true}>
                        <div className='right-fourth'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>地理位置统计</span>
                            </ModuleTitle>
                            <div className='right-fourth-content'>
                                <Option4 Data4={rightFour}></Option4>
                            </div>
                        </div>
                    </BorderBox8>
                </RightFourthBox>
            </RightPage>
        )
    }
}

const mapStateToProps = (state) => {
    //console.log(state.rightTwoCovidData);
    if (state.select.selectList[0].event === "covid") {
        return {
            rightOne: state.rightOneCovidData,
            rightTwo: state.rightTwoCovidData,
            rightThree: state.rightThreeCovidData,
            rightFour: state.rightFourCovidData,
        };
    } else if (state.select.selectList[0].event === "earthquake") {
        return {
            rightOne: state.rightOneEarthquakeData,
            rightTwo: state.rightTwoEarthquakeData,
            rightThree: state.rightThreeEarthquakeData,
            rightFour: state.rightFourEarthquakeData,
        };
    } else if (state.select.selectList[0].event === "sing") {
        return {
            rightOne: state.rightOneSingData,
            rightTwo: state.rightTwoSingData,
            rightThree: state.rightThreeSingData,
            rightFour: state.rightFourSingData,
        };
    } else if (state.select.selectList[0].event === "commerce") {
        return {
            rightOne: state.rightOneCommerceData,
            rightTwo: state.rightTwoCommerceData,
            rightThree: state.rightThreeCommerceData,
            rightFour: state.rightFourCommerceData,
        };
    }
};
const mapStateToDispatch = dispatch => ({});

export default connect(mapStateToProps, mapStateToDispatch)(index);