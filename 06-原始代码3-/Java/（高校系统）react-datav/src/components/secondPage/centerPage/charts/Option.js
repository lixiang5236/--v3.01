import React, { PureComponent } from 'react';
import { ScrollBoard } from '@jiaminghi/data-view-react';

class Option extends PureComponent {
    constructor(props) {
        super(props);
        this.state = {
            config: {
                headerBGC: 'rgba(68,61,197,.3)',
                oddRowBGC: 'rgba(9,24,79,.5)',
                evenRowBGC: 'rgba(7,12,52,.5)',
                columnWidth: ['200', '200', '600', '300', '200'],
                align: ['left'],
                rowNum: 9,              // 增加显示行数
                waitTime: 800,         // 滚动间隔时间
                carousel: 'single',      // 单行滚动
                header: ['事件名称', '评论用户', '评论内容', '时间', '关键词']
            },
        };
        this.tableRef = React.createRef();
    }

    componentDidMount() {
        this.calculateColumnWidth();
        window.addEventListener('resize', this.calculateColumnWidth);
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.calculateColumnWidth);
    }

    calculateColumnWidth = () => {
        const updatedColumnWidth = [
            '200',
            '200',
            '600',
            '300',
            '200',
        ];

        this.setState({
            config: {
                ...this.state.config,
                columnWidth: updatedColumnWidth,
            },
        });
    };

    render() {
        const { option } = this.props;
        
        // 确保 option 是数组格式，并且数据量足够
        const data = Array.isArray(option) ? option : [];
        
        const config = {
            ...this.state.config,
            data: data
        };

        return (
            <div ref={this.tableRef}>
                {data.length > 0 && (
                    <ScrollBoard
                        config={config}
                        style={{
                            width: '99.7%',
                            height: '85vh',  // 增加高度以显示更多行
                            marginLeft: '0.3%',
                        }}
                    />
                )}
            </div>
        );
    }
}

export default Option;