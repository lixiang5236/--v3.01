import React, { PureComponent } from 'react';
import Chart from '../../../utils/chart';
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
        const { Data1 } = this.props;
        return (
            <div
                style={{
                    width: '99%',
                    height: '18vh',
                }}>
                {Data1 ? (
                    <Chart
                        renderer={renderer}
                        option={ExampleOption1(Data1)}
                    />
                ) : (
                    ''
                )}
            </div>
        )
    }
}

// export default Option1;