import styled from 'styled-components';
import bg from '../assets/pageBg.png';

export const IndexPageStyle = styled.div`
  position: relative;
  overflow: hidden;
  margin: 0px;
  padding: 10px 0 0 0;
   background: url(${bg}) center center no-repeat;
  //background-color: RGB(0, 11, 6); /* 设置背景颜色为黑色 */
  background-size: cover;
   height: 100vh;
`;
export const IndexPageContent = styled.div`
  // display: flex;
  justify-content: space-between;
  flex-wrap: nowrap;
  .center-page {
    flex: 1;
  }
   height: 100%;
`;