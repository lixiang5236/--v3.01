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
        const { mapData } = this.props;
        return (
            <div
                style={{
                    width: '100%',
                    height: '60vh',
                }}>
                {mapData ? (
                    <Chart
                        renderer={renderer}
                        option={ExampleOption1(mapData)}
                    />
                ) : (
                    ''
                )}
            </div>
        )
    }
}