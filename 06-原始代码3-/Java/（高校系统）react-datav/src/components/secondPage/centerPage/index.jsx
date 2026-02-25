// import React, { PureComponent } from 'react';
// import { CenterPage, CenterFirstBox, CenterSecondBox, Box } from './style';
// import { BorderBox13 } from '@jiaminghi/data-view-react';
// import Option from './charts/Option';
// import { ModuleTitle } from '../../../../style/globalStyledSet';
// import { connect } from 'dva';

// class Index extends PureComponent {
//     constructor(props) {
//         super(props);
//         this.state = {
//             showOption: true,
//         };
//     }

//     render() {
//         const { option } = this.props;
//         return (
//             <CenterPage>
//                 <CenterFirstBox>
//                     <div className='center-first'>
//                         <Option />
//                     </div>
//                 </CenterFirstBox>
//                 <Box />
//                 <CenterSecondBox>
//                     <BorderBox13>
//                         <div className='center-second'>
//                             <ModuleTitle>
//                                 <i className="iconfont">&#xe88e;</i>
//                                 <span>网民评论</span>
//                             </ModuleTitle>
//                             <Option option={option} />
//                         </div>
//                     </BorderBox13>
//                 </CenterSecondBox>
//             </CenterPage>
//         );
//     }
// }

// const mapStateToProps = (state) => {
//     return {
//         option: state.centerPage,
//     };
// };

// const mapDispatchToProps = (dispatch) => ({});

// export default connect(mapStateToProps, mapDispatchToProps)(Index);











import React, { PureComponent } from 'react';
import { CenterPage, CenterFirstBox, CenterSecondBox, Box } from './style';
import { BorderBox13 } from '@jiaminghi/data-view-react';
import Option from './charts/Option';
import { ModuleTitle } from '../../../../style/globalStyledSet';
import { connect } from 'dva';

class Index extends PureComponent {
    componentDidMount() {
        // 组件挂载时获取数据
        this.props.dispatch({
            type: 'secondPagecommerce/getSecondPageCommerceData'
        });
    }

    render() {
        const { option } = this.props;
        return (
            <CenterPage>
                <CenterFirstBox>
                    <div className='center-first'>
                        <Option />
                    </div>
                </CenterFirstBox>
                <Box />
                <CenterSecondBox>
    <BorderBox13>
        <ModuleTitle>
            <i className="iconfont">&#xe88e;</i>
            <span>网民评论</span>
        </ModuleTitle>
        <div className='center-second'>
            <Option option={option} />
        </div>
    </BorderBox13>
</CenterSecondBox>
            </CenterPage>
        );
    }
}

const mapStateToProps = (state) => {
    return {
        option: state.secondPagecommerce
    };
};

export default connect(mapStateToProps)(Index);