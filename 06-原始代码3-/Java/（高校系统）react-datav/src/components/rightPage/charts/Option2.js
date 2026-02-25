import React, { PureComponent } from 'react';
import Chart from '../../../utils/chart';
import { ExampleOption2 } from './options';

export default class Option2 extends PureComponent {
    constructor() {
        super();
        this.state = {
            renderer: 'canvas',
        };
    }

    render() {
        const { renderer } = this.state;
        const { Data2 } = this.props;
        return (
            <div
                style={{
                    width: '99%',
                    height: '18vh',
                }}>
                {Data2 ? (
                    <Chart
                        renderer={renderer}
                        option={ExampleOption2(Data2)}
                    />
                ) : (
                    ''
                )}
            </div>
        )
    }
}