import React, { PureComponent } from 'react';
import { RightPage, RightFirstBox, RightSecondBox } from './style';
import { ModuleTitle } from '../../../../style/globalStyledSet';
import { BorderBox7 } from '@jiaminghi/data-view-react';
import Option from './charts/Option';
import Option1 from './charts/Option1';
import { connect } from 'dva';

class index extends PureComponent {
    constructor(props) {
        super();
        // super(props);
        this.state = {};
    }
    render() {
        const { cloudSing } = this.props;
        const { cloudCommerce } = this.props;
        return (
            <RightPage>
                {/* 第一个图表 */}
                <RightFirstBox>
                    <BorderBox7 color={['rgba(78,208,219)']}>
                        <div className='right-first'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>学术造假</span>
                            </ModuleTitle>
                            <div className='right-first-content'>
                                <Option cloudSing={cloudSing}></Option>
                            </div>
                        </div>
                    </BorderBox7>
                </RightFirstBox>
                <RightSecondBox>
                    <BorderBox7 color={['rgba(78,208,219)']}>
                        <div className='right-second'>
                            <ModuleTitle>
                                <i className="iconfont">&#xe7f7;</i>
                                <span>中南财经</span>
                            </ModuleTitle>
                            <div className='right-second-content'>
                                <Option1 cloudCommerce={cloudCommerce}></Option1>
                            </div>
                        </div>
                    </BorderBox7>
                </RightSecondBox>
            </RightPage>
        )
    }
}

const mapStateToProps = state => {
    return {
        cloudSing: state.wordcloudSingData,
        cloudCommerce: state.wordcloudCommerceData
    };
};

const mapStateToDispatch = dispatch => ({});

export default connect(mapStateToProps, mapStateToDispatch)(index);