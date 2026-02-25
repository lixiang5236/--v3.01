import dva from 'dva';
import createHistory from 'history/createHashHistory';
import './utils/flexible';

// 1. Initialize
const app = dva({
  history: createHistory(),
});

// 2. Plugins
// app.use({});

// 3. Model
// 添加认证模型

// app.model(require('./models/example').default);
app.model(require('./models/select').default);
app.model(require('./models/auth').default); 
app.model(require('./models/centerPageCovid').default);
app.model(require('./models/centerPageEarthquake').default);
app.model(require('./models/centerPageSing').default);
app.model(require('./models/centerPageCommerce').default);
app.model(require('./models/secondPagecommerce.js').default);
app.model(require('./models/leftOneCovidData').default);
app.model(require('./models/leftOneEarthquakeData').default);
app.model(require('./models/leftOneSingData').default);
app.model(require('./models/leftOneCommerceData').default);
app.model(require('./models/leftTwoCovidData').default);
app.model(require('./models/leftTwoEarthquakeData').default);
app.model(require('./models/leftTwoSingData').default);
app.model(require('./models/leftTwoCommerceData').default);
app.model(require('./models/leftThreeCovidData').default);
app.model(require('./models/leftThreeEarthquakeData').default);
app.model(require('./models/leftThreeSingData').default);
app.model(require('./models/leftThreeCommerceData').default);
app.model(require('./models/leftFourCovidData').default);
app.model(require('./models/leftFourEarthquakeData').default);
app.model(require('./models/leftFourSingData').default);
app.model(require('./models/leftFourCommerceData').default);
app.model(require('./models/mapCovidData').default);
app.model(require('./models/mapEarthquakeData').default);
app.model(require('./models/mapSingData').default);
app.model(require('./models/mapCommerceData').default);
app.model(require('./models/rightOneCovidData').default);
app.model(require('./models/rightOneEarthquakeData').default);
app.model(require('./models/rightOneSingData').default);
app.model(require('./models/rightOneCommerceData').default);
app.model(require('./models/rightTwoCovidData').default);
app.model(require('./models/rightTwoEarthquakeData').default);
app.model(require('./models/rightTwoSingData').default);
app.model(require('./models/rightTwoCommerceData').default);
app.model(require('./models/rightThreeCovidData').default);
app.model(require('./models/rightThreeEarthquakeData').default);
app.model(require('./models/rightThreeSingData').default);
app.model(require('./models/rightThreeCommerceData').default);
app.model(require('./models/rightFourCovidData').default);
app.model(require('./models/rightFourEarthquakeData').default);
app.model(require('./models/rightFourSingData').default);
app.model(require('./models/rightFourCommerceData').default);
app.model(require('./models/wordcloudCovidData').default);
app.model(require('./models/wordcloudEarthquakeData').default);
app.model(require('./models/wordcloudSingData').default);
app.model(require('./models/wordcloudCommerceData').default);
app.model(require('./models/knowledgeGraph').default);
app.model(require('./models/nodesData').default);
app.model(require('./models/edgesData').default);
// 4. Router
app.router(require('./router.jsx').default);

// 5. Start
app.start('#root');
