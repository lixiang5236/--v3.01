import React, { PureComponent } from 'react';
import Chart from '../../../../utils/chart';
import { ExampleOption1 } from './options';

export default class Option1 extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            renderer: 'canvas',
        };
    }

    render() {
        const { renderer } = this.state;
        const { cloudEarthquake } = this.props;
        return (
            <div
                style={{
                    width: '99%',
                    height: '40vh',
                }}>
                {cloudEarthquake ? <Chart
                    renderer={renderer}
                    option={ExampleOption1(cloudEarthquake)}
                /> : ''}
            </div>
        )
    }
}