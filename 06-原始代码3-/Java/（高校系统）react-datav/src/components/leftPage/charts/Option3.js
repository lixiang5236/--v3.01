import React, { PureComponent } from 'react';
import Chart from '../../../utils/chart';
import { ExampleOption3 } from './options';

class Option3 extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            renderer: 'canvas',
        };
    }

    render() {
        const { renderer } = this.state;
        const { Data3 } = this.props;
        return (
            <div
                style={{
                    width: '99%',
                    height: '18vh',
                }}>
                {Data3 ? (
                    <Chart
                        renderer={renderer}
                        option={ExampleOption3(Data3)}
                    />
                ) : (
                    ''
                )}
            </div>
        );
    }
}

export default Option3;
