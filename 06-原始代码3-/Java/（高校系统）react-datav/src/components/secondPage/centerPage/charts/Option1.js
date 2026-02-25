import React, { PureComponent } from 'react';
import Chart from '../../../../utils/chart';
import { ExampleOption1 } from './options';

export default class Option1 extends PureComponent {
    constructor() {
        super();
        this.state = {
            renderer: 'canvas',
        };
    }

    render() {
        const { renderer } = this.state;
        // const { Option1Data } = this.props;
        return (
            <div
                style={{
                    width: '99%',
                    height: '80vh',
                }}>
                <Chart
                    renderer={renderer}
                    option={ExampleOption1()}
                // option={ExampleOption1(Option1Data)}
                />
            </div>
        )
    }
}

// export default Option1;