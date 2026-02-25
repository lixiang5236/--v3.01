// RiskAdviceStyle.js
import styled from 'styled-components';
import bg from '../../assets/icon/bg.png'

export const RiskContainer = styled.div`
  /*background: url(${bg}) center center no-repeat;*/
  background-size: cover;
  padding: 30px;
  color: white;
  height: 100vh;
`;

export const PostTable = styled.div`
  background: #111;
  padding: 15px;
  margin-bottom: 20px;
`;

export const PromptArea = styled.div`
  margin-top: 20px;
`;

export const StrategyResult = styled.div`
  margin-top: 30px;
  background: #222;
  padding: 15px;
  border-left: 3px solid #00ffcc;
`;
