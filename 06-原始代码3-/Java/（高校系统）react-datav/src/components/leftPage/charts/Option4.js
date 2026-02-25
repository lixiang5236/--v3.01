import React, { PureComponent } from 'react';
import Chart from '../../../utils/chart';
import { ExampleOption4 } from './options';

class Option4 extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            renderer: 'canvas',
        };
    }

    render() {
        const { renderer } = this.state;
        const { Data4 } = this.props;
        return (
            <div
                style={{
                    width: '99%',
                    height: '18vh',
                }}>
                {Data4 ? (
                    <Chart
                        renderer={renderer}
                        option={ExampleOption4(Data4)}
                    />
                ) : (
                    ''
                )}
            </div>
        );
    }
}

export default Option4;