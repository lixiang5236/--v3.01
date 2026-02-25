import React, { PureComponent } from 'react';
import Chart from '../../../../utils/chart';
import { ExampleOption } from './options';

export default class Option extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            renderer: 'canvas',
        };
    }

    render() {
        const { renderer } = this.state;
        const { cloudSing } = this.props;
        return (
            <div
                style={{
                    width: '99%',
                    height: '40vh',
                }}>
                {cloudSing ? <Chart
                    renderer={renderer}
                    option={ExampleOption(cloudSing)}
                /> : ''}
            </div>
        )
    }
}