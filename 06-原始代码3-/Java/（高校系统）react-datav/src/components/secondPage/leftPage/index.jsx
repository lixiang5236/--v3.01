import React, { PureComponent } from 'react';
import { LeftPage, LeftFirstBox, LeftSecondBox } from './style';
import { ModuleTitle } from '../../../../style/globalStyledSet';
import Option from './charts/Option';
import Option1 from './charts/Option1';
import { connect } from 'dva';
import { BorderBox7 } from '@jiaminghi/data-view-react';

class index extends PureComponent {
    constructor(props) {
        super();
        // super(props);
        this.state = {};
    }
    render() {
        // const { } = this.props;
        const { cloudCovid } = this.props;
        const { cloudEarthquake } = this.props;
        return (
            <LeftPage>
                {/* 第一个图表 */}

                <LeftFirstBox>
                    <BorderBox7 color={['rgba(78,208,219)']}>
                        <div className='left-first'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>姜萍事件</span>
                            </ModuleTitle>
                            <div className='left-first-content'>
                                <Option cloudCovid={cloudCovid}></Option>
                            </div>
                        </div>
                    </BorderBox7>
                </LeftFirstBox>
                <LeftSecondBox>
                    <BorderBox7 color={['rgba(78,208,219)']}>
                        <div className='left-second'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>南京师范</span>
                            </ModuleTitle>
                            <div className='left-second-content'>
                                <Option1 cloudEarthquake={cloudEarthquake}></Option1>
                            </div>
                        </div>
                    </BorderBox7>
                </LeftSecondBox>

            </LeftPage>
        )
    }
}
const mapStateToProps = state => {
    //console.log(state.wordcloudEarthquakeData);
    return {
        cloudCovid: state.wordcloudCovidData,
        cloudEarthquake: state.wordcloudEarthquakeData
    };
};

const mapStateToDispatch = dispatch => ({});

export default connect(mapStateToProps, mapStateToDispatch)(index);