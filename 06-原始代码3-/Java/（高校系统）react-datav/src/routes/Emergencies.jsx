import React, { Component } from 'react';
import { connect } from 'dva';
import { IndexPageStyle, IndexPageContent } from './style';
import TopPage from '../components/topPage';
import LeftPage from '../components/secondPage/leftPage';
import CenterPage from '../components/secondPage/centerPage';
import RightPage from '../components/secondPage/rightPage';

class Emergencies extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }
    render() {
        return (
            <IndexPageStyle>
                <TopPage />
                <IndexPageContent>
                    <LeftPage />
                    <CenterPage className='center-page' />
                    <RightPage />
                </IndexPageContent>
            </IndexPageStyle>
        );
    }
}

export default connect()(Emergencies);
