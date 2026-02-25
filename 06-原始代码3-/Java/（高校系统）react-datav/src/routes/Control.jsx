import React, { Component } from 'react';
import { connect } from 'dva';
import { IndexPageStyle} from './style';
import TopPage from '../components/topPage';
import ControlPage from '../components/controlPage';

class Control extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        return (
            <IndexPageStyle >
                <TopPage />
                <ControlPage />
            </IndexPageStyle >
        )
    }
}

export default connect()(Control);