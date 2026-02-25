import React, { Component } from 'react';
import { connect } from 'dva';
import { IndexPageStyle } from './style';
import TopPage from '../components/topPage';
import DialogueAnalysis from '../components/dialogueAnalysis';

class DialogueRoute extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        return (
            <IndexPageStyle>
                <TopPage />
                <DialogueAnalysis />
            </IndexPageStyle>
        )
    }
}

export default connect()(DialogueRoute);