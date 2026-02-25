import streamlit as st
from streamlit_option_menu import option_menu
import crawler, processor, predictor, result, alert, analysis, libary_managmenet  # 假设你已定义这些模块

def main():
    

    # ---- 侧边栏菜单栏 ----
    with st.sidebar:
       

        page = option_menu(
            menu_title="导航菜单",  # 可设为 None 不显示标题
            options=[
                "数据爬取",
                "数据展示与预处理",
                "安全等级预测",
                "预测结果展示",
                "预案库建议",
                "预案库管理",
                "数据结果分析"
            ],
            icons=[
                "cloud-download", "table", "shield-lock", "graph-up",
                "lightbulb", "folder2-open", "bar-chart-line"
            ],
            default_index=0,
            orientation="vertical",
            styles={
                "container": {
                    "padding": "0!important",
                    "background-color": "#f4f6fb",
                    "border-radius": "8px"
                },
                "icon": {"color": "#1f4e79", "font-size": "18px"},
                "nav-link": {
                    "font-size": "16px",
                    "text-align": "left",
                    "margin": "4px 8px",
                    "padding": "10px 15px",
                    "border-radius": "6px",
                    "color": "#1f1f1f",
                    "background-color": "#ffffff",
                    "--hover-color": "#dceeff"
                },
                "nav-link-selected": {
                    "background-color": "#1f4e79",
                    "color": "white",
                    "font-weight": "600",
                    "box-shadow": "inset 3px 0 0 0 #147dd1"
                }
            }
        )

    # ---- 页面内容渲染 ----
    if page == "数据爬取":
        crawler.main()
    elif page == "数据展示与预处理":
        processor.main()
    elif page == "安全等级预测":
        predictor.main()
    elif page == "预测结果展示":
        result.main()
    elif page == "预案库建议":
        alert.main()
    elif page == "数据结果分析":
        analysis.main()
    elif page == "预案库管理":
        libary_managmenet.main()

if __name__ == "__main__":
    st.markdown("""
    <style>
    /* 缩小 Sidebar 宽度 */
    [data-testid="stSidebar"] {
        min-width: 100 !important;
        max-width: 100 !important;
        width: 300px !important;
    }

   

    
    </style>
""", unsafe_allow_html=True)
    st.markdown("""
    <style>
    /* 靠左对齐并移除顶部空白 */
    .block-container {
        margin-left: 0 !important;
        padding-left: 1rem !important;
        padding-right: 1rem !important;
        padding-top: 0rem !important;  /* 原因空白太大，设置为更小 */
    }

    /* 移除页面顶部 header 区域间距（Streamlit 默认 logo/header） */
    header {
        margin-top: -500px;
    }

    /* 靠左标题 */
    .block-container h1, .block-container h2, .block-container h3 {
        text-align: left !important;
    }

    /* 按钮靠左 */
    div.stButton > button {
        margin: 0 !important;
    }
    </style>
""", unsafe_allow_html=True)

    main()
