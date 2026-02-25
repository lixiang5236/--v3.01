import styled from 'styled-components';
import { TitleColor } from '../../../style/color'

export const TopBox = styled.div`
    .top-box {
        // border: 2px solid white;
        display:flex;
        align-item:center;
        justify-content: center;
        width:100%;
        float:left;
        height:8.8vh;
        // box-shadow:0px 4px 6px #685888;
        .nav{
            height:100%;
        }
        .title-box {
            display: flex;
            .title {
                position: relative;
                text-align: center;
                margin-top: 0.23rem;
                background-size: cover;
                background-repeat: no-repeat;
                .title-text {
                    font-size: 0.3rem;
                    position: relative;
                    bottom: 0;
                    // left: 50%;
                    color: #fff;
                    transform: translate(-50%);
                }
                .top_decoration6 {
                    margin-top: 0.1rem;
                    width: 6.5rem;
                    height: 0.2rem;
                }
            }
        }
    }
`;

export const TimeBox = styled.div`
    position: absolute;
    left: 1.45rem;
    margin-top: 0.33rem;
    margin-bottom: 0.37rem;
    text - align: right;
    color: #fff;
    h3{
        font - size: 0.23px;
        color: ${TitleColor};
    }
`;

export const NavBox = styled.div`
    position: absolute;
    right: 0.80rem;
    text-align: right;
    color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-width: 500px;
    
    .nav{
        flex: 1;
        .items{
            display: flex;
            align-items: center;
            margin-left: 12rem;
            .a{
                display: inline-block;
                font-size: 0.23rem;
                text-decoration: none;
                margin-left: 0.63rem;
                color: ${TitleColor};
                font-weight: bold;
                transition: color 0.2s;
            }
            .a:first-child {
                margin-left: 0;
            }
            .aa{
                color:#fff;
            }
            .a:hover {
                color: #40a9ff;
            }
        }
    }
    
    .user-info {
        margin-top: 0.33rem;
        margin-left: 0.5rem;
        font-size: 0.23rem;
        color: ${TitleColor};
        font-weight: bold;
        display: flex;
        align-items: center;
    }
`;