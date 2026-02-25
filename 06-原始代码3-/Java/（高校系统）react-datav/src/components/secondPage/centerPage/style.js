import styled from 'styled-components';
export const CenterPage = styled.div`
  display: flex;
  flex-direction: column;
  float: left;
  width: 52%;
  height: 90vh;
  position: relative;
`;

export const CenterFirstBox = styled.div`
  position: relative;
  height: 45%;
  width: 100%;
  margin-top: 45%;  // 保持这个值不变，因为上面的对齐已经正确
  .center-first {
    position: relative;
    margin-left: 3.8%;
    margin-right: 7.3%;
    height: 96.3%;
  }
`;

export const Box = styled.div`
  position: relative;
  height: 0%;
  width: 100%;
`;





export const CenterSecondBox = styled.div`
  position: absolute;
  top: 0;
  height: 98%;
  width: 100%;

  .ModuleTitle {
    height: 40px;
    line-height: 40px;
    padding: 0 20px;
    
    i {
      margin-right: 8px;
    }
    
    span {
      font-size: 16px;
    }
  }

  .center-second {
    height: calc(100% - 40px);
    width: 100%;
    padding: 0;
    margin: 0;
    position: relative;
  }

  .BorderBox13 {
    width: 100%;
    height: 100%;
    padding: 0;
    overflow: hidden;
  }
`;

