import styled from 'styled-components';

export const CenterPage = styled.div`
  display: flex;
  flex-direction: column;
  float: left;
  width: 52%;
  height: 90vh;
  // border: 2px solid green;
`;

export const CenterFirstBox = styled.div`
  position: relative;
  height: 67%;
  width: 100%;
  // border: 2px solid red;
  .center-first{
    position:relative;
    margin-left: 3.8%;
    margin-right: 7.3%;
    height: 96.3%;
    // border: 2px solid white;
       .img {
        position:absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
        }
      // .img img {
      //   display: block;
      //   max-width: 100%;
      //   max-height: 98%;
      //   margin-top: 2%;
      //   }   
      .left-first-content{
        
         position:absolute;
        
        padding-top:30px;
        
        
        li {
          display: block;
          padding-top:30px;
        //   display: inline-block;
        // padding: 10px;
        }
          #neon-a {
            display: grid;
            // display: flex;
            align-items: center;
            justify-content: space-around;
            height: 100%;
            background: transparent;
            // background: red; 
        }


        .a {
            display:inline-block;
            border: 1px solid;
            background-color: transparent;
            text-transform: uppercase;
            font-size: 14px;
            padding: 10px 20px;
            font-weight: 300;
            text-decoration: none;
        }
        
        .one {
            color: #4cc9f0;
            
        }
        .a:hover {
            color: white;
            border: 0;
        }

        .one:hover {
          padding: 11px 20px;
            background-color: rgba(100, 149, 237, 0.5);
             -webkit-box-shadow: 10px 10px 99px 6px rgba(76, 201, 240, 1);
             -moz-box-shadow: 10px 10px 99px 6px rgba(76, 201, 240, 1);
             box-shadow: 10px 10px 99px 6px rgba(76, 201, 240, 1);
        }
        
      }
      .second-content{
        float:right;
        height:100%;
        margin-top:53vh;
        .show{
          font-size:20px;
        }
      }    
  }
  .
`;

export const Box = styled.div`
  position: relative;
  height: 5%;
  width: 100%;
  // border: 2px solid green;
`;

export const CenterSecondBox = styled.div`
  position: relative;
  height: 24%;
  width: 100%;
  // border: 2px solid red;
`;