import request from '../utils/request';

// 获取左一covid界面数据请求
export const getLeftOneCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=leftOne').then(response => {
        // console.log(response.data);
        return response.data;
    });
};

// 获取左一earthquake界面数据请求
export const getLeftOneEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=leftOne').then(response => {
        // console.log(response.data);
        return response.data;
    });
};

// 获取左一sing界面数据请求
export const getLeftOneSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=leftOne').then(response => {
        // console.log(response.data);
        return response.data;
    });
};

// 获取左一commerce界面数据请求
export const getLeftOneCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=leftOne').then(response => {
        // console.log(response.data);
        return response.data;
    });
};


// 获取左二covid界面数据请求
export const getLeftTwoCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=leftTwo').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左二earthquake界面数据请求
export const getLeftTwoEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=leftTwo').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左二sing界面数据请求
export const getLeftTwoSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=leftTwo').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左二commerce界面数据请求
export const getLeftTwoCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=leftTwo').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左三covid界面数据请求
export const getLeftThreeCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=leftThree').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左三earthquake界面数据请求
export const getLeftThreeEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=leftThree').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左三sing界面数据请求
export const getLeftThreeSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=leftThree').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左三commerce界面数据请求
export const getLeftThreeCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=leftThree').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左四covid界面数据请求
export const getLeftFourCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=leftFour').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左四earthquake界面数据请求
export const getLeftFourEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=leftFour').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左四sing界面数据请求
export const getLeftFourSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=leftFour').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取左四commerce界面数据请求
export const getLeftFourCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=leftFour').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取中间covid评论数据请求
export const getCenterPageCovidData = async () => {
    return request('http://127.0.0.1:5050/stake/getAllStake?events=covid').then(response => {
        // console.log(response.data);
        return response.data;

    });
};

// 获取中间earthquake评论数据请求
export const getCenterPageEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/stake/getAllStake?events=earthquake').then(response => {
        // console.log(response.data);
        return response.data;

    });
};
// 获取中间sing评论数据请求
export const getCenterPageSingData = async () => {
    return request('http://127.0.0.1:5050/stake/getAllStake?events=sing').then(response => {
        // console.log(response.data);
        return response.data;

    });
};
// 获取中间commerce评论数据请求
export const getCenterPageCommerceData = async () => {
    return request('http://127.0.0.1:5050/stake/getAllStake?events=commerce').then(response => {
        // console.log(response.data);
        return response.data;

    });
};

// 获取地图covid界面数据请求
export const getMapCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=center').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取地图earthquake界面数据请求
export const getMapEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=center').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取地图sing界面数据请求
export const getMapSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=center').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取地图commerce界面数据请求
export const getMapCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=center').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右一covid界面数据请求
export const getRightOneCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=rightOne').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右一earthquake界面数据请求
export const getRightOneEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=rightOne').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右一sing界面数据请求
export const getRightOneSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=rightOne').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右一commerce界面数据请求
export const getRightOneCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=rightOne').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右二covid界面数据请求
export const getRightTwoCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=rightTwo').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右二earthquake界面数据请求
export const getRightTwoEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=rightTwo').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右二sing界面数据请求
export const getRightTwoSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=rightTwo').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右二commerce界面数据请求
export const getRightTwoCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=rightTwo').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右三covid界面数据请求
export const getRightThreeCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=rightThree').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右三earthquake界面数据请求
export const getRightThreeEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=rightThree').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右三sing界面数据请求
export const getRightThreeSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=rightThree').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右三commerce界面数据请求
export const getRightThreeCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=rightThree').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右四covid界面数据请求
export const getRightFourCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=covid&work=rightFour').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右四earthquake界面数据请求
export const getRightFourEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=earthquake&work=rightFour').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右四sing界面数据请求
export const getRightFourSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=sing&work=rightFour').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取右四commerce界面数据请求
export const getRightFourCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/datav/getDatav?events=commerce&work=rightFour').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取covid词云图界面数据请求
export const getCloudCovidData = async () => {
    return request('http://127.0.0.1:5050/prod-api/cloud/getCloud?event=covid').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取earthquake词云图界面数据请求
export const getCloudEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/prod-api/cloud/getCloud?event=earthquake').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取sing词云图界面数据请求
export const getCloudSingData = async () => {
    return request('http://127.0.0.1:5050/prod-api/cloud/getCloud?event=sing').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取commerce词云图界面数据请求
export const getCloudCommerceData = async () => {
    return request('http://127.0.0.1:5050/prod-api/cloud/getCloud?event=commerce').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

// 获取知识图谱数据请求
export const getKnowledgeGraphData = async () => {
    return request('/api/KnowledgeGraphData').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

//获得知识图谱实体
export const getNodesData = async () => {
    return request('http://127.0.0.1:5050/prod-api/know/getNodes').then(response => {
        //console.log(response.data);
        return response.data;
    });
};

//获得知识图谱关系
export const getEdgesData = async () => {
    return request('http://127.0.0.1:5050/prod-api/know/getEdges').then(response => {
        //console.log(response.data);
        return response.data;
    });
};


// 获取第二页评论数据请求
export const getSecondPageCommerceData= async () => {
    return request('http://127.0.0.1:5050/second/getAllSecond?events=covid').then(response => {
        return response.data;
    });
};

export const getSecondPageEarthquakeData = async () => {
    return request('http://127.0.0.1:5050/second/getAllSecond?events=earthquake').then(response => {
        return response.data;
    });
};

export const getSecondPageSingData = async () => {
    return request('http://127.0.0.1:5050/second/getAllSecond?events=sing').then(response => {
        return response.data;
    });
};

export const getSecondPageCommerce1Data = async () => {
    return request('http://127.0.0.1:5050/second/getAllSecond?events=commerce').then(response => {
        return response.data;
    });
};
