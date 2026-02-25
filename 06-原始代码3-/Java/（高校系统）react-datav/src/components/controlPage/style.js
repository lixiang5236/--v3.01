import styled from 'styled-components';

export const Box = styled.div`  
  //display: flex;
  //flex-direction: column;
  //float: center;
  
  //  margin-left: 150px;
.info-box {
  position: relative;
  color: white;
  width: 200px;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
  //background: linear-gradient(to right, #1a237e, #00bcd4);
  overflow: hidden;
}

.title-box {
  background-color: #333;
  color: white;
  padding: 10px;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  font-family: Impact, sans-serif;
  text-shadow: 1px 1px #000;
}

.content-box {
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 10px;
  opacity: 0;
  border-radius: 0 0 10px 10px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  transform: translateY(-20px);
  transition: all 0.5s ease-in-out;
  box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.1);
}

.info-box::before {
  content: '';
  position: absolute;
  top: -5px;
  left: -5px;
  right: -5px;
  bottom: -5px;
  z-index: -1;
  border-radius: 10px;
  background: linear-gradient(45deg, rgba(255, 0, 0, 0.5), rgba(255, 255, 0, 0.5), rgba(0, 255, 0, 0.5), rgba(0, 255, 255, 0.5), rgba(0, 0, 255, 0.5), rgba(255, 0, 255, 0.5), rgba(255, 0, 0, 0.5), rgba(255, 255, 0, 0.5), rgba(0, 255, 0, 0.5));
  background-size: 600% 600%;
  animation: rainbow-border 12s linear infinite;
}

@keyframes rainbow-border {
  0% {
    background-position: 0 0;
  }
  50% {
    background-position: 300% 0; /* 在中间增加一个关键帧 */
  }
  100% {
    background-position: 600% 0;
  }
}

.info-box:hover .content-box {
  opacity: 1;
  transform: translateY(0);
}
  #search {
    width:100%;
  }  
.title {
    font-size: 30px;
    color: #ffffff;
    float:left;
    margin-top: 1.5px;
    margin-left: 150px;
    text-transform: uppercase;
    letter-spacing: 8px;
    //font-family: 'Neon Font', cursive;
    text-shadow: 0 0 10px #4cc9f0, 0 0 20px #4cc9f0, 0 0 30px #4cc9f0;
    animation: flicker 1s infinite alternate;
}

@keyframes flicker {
    0% {
        opacity: 1;
    }
    50% {
        opacity: 0.5;
    }
    100% {
        opacity: 1;
    }
}

  .input-container {
    position: relative;
    display: inline-block;

    float:right;
    margin-right: 70px;
  }
  .input-container .input {
    color: white;
    border: none;
    background-color: rgba(128, 128, 128, 0.5);
    height: 30px;
    padding: 0 10px;
    width: 200px;
    outline: none;
    font-size: 16px;
    border-radius: 20px;
    transition: all 0.3s ease;
  }

  .input-container .input:focus {
    background-color: rgba(128, 128, 128, 0.8);
    box-shadow: 0 0 5px #4cc9f0;;
  }

  .input-container .input:focus + .search-btn {
    border-color: #4cc9f0;;
    animation: border-glow 2s infinite;
  }

  @keyframes border-glow {
    0% {
      box-shadow: 0 0 5px rgba(76, 201, 240, 0.3);
    }
    50% {
      box-shadow: 0 0 20px rgba(76, 201, 240, 0.5);
    }
    100% {
      box-shadow: 0 0 5px rgba(76, 201, 240, 0.3);
    }
  }

  .search-btn {
    padding: 0 20px;
    vertical-align: baseline;
    border: 2px solid lightgray;
    border-radius: 20px;
    background-color: rgba(128, 128, 128, 0.5);
    color: white;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    position: absolute;
    top: 0;
    right: 0;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .search-btn:hover {
    background-color: rgba(128, 128, 128, 0.8);
  }
    #mynetwork {
            width: 100%;
            height: 100vh;
            //border: 1px solid lightgray;
        }
  .overlay-box {
    position: fixed; 
    top: 15vh;
    right: 0;
    width: 100px; 
    // height: 90%;
    background-color: rgba(0, 0, 0, 0.5); 
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 10px 0 0 10px;
}
.overlay-box li {
    font-size: 14px;
    line-height: 1.8;
    font-weight: bold; 
}
`;