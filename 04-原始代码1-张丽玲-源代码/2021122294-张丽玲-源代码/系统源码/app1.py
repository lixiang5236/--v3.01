
import pandas as pd

import numpy as np
from datetime import time,datetime
# slider,select_slider,time,datetime,range(12,24),value
#tab1, tab2 = st.tabs(["Streamlit theme (default)", "Altair native theme"])
#joint chart,时间选择器，柱状图，selectbox,multiselect,checkbox,st.info,accept_multiple_files,file.name
#download  st.data_editor session management  st.rerun()
#cache: st.cache_data for data,
# st.cache_resource for resource database connect, model loading
#st.plotly_chart  plotly.graph_objects go candle  image
#  form for login. registe,multiselect,parameter setting
# local rerun function st.expander
import altair as alt
import streamlit as st
from vega_datasets import data


import streamlit as st
import pandas as pd
import streamlit as st
import pandas as pd
import multiprocessing
import time
import streamlit as st
import pandas as pd
import streamlit as st


import streamlit as st
import streamlit as st
import requests
import pandas as pd
import streamlit as st
import plotly.express as px
import pandas as pd
import matplotlib.pyplot as plt

import streamlit as st
import plotly.graph_objects as go
import pandas as pd
import numpy as np


# 生成随机模拟的股票数据
def generate_stock_data(days=300):
    dates = pd.date_range(start="2024-01-01", periods=days)
    open_prices = np.random.rand(days) * 100 + 50
    high_prices = open_prices + np.random.rand(days) * 10
    low_prices = open_prices - np.random.rand(days) * 10
    close_prices = open_prices + np.random.randn(days) * 5

    data = {
        "Date": dates,
        "Open": open_prices,
        "High": high_prices,
        "Low": low_prices,
        "Close": close_prices,
    }
    return pd.DataFrame(data)


# 生成模拟股票数据
df = generate_stock_data()

# 创建交互式图表
fig = go.Figure(
    data=[
        go.Candlestick(
            x=df["Date"],
            open=df["Open"],
            high=df["High"],
            low=df["Low"],
            close=df["Close"],
        )
    ]
)

fig.update_layout(title="模拟股票价格", xaxis_title="Date", yaxis_title="Price")


# onselect 回调函数
def handle_selection():
    selected_points = st.session_state.stock_chart.selection.points
    st.write("Selected Stock Data Points:")

    df = pd.DataFrame(columns=["日期", "开盘价", "收盘价", "最高价", "最低价"])

    for idx, p in enumerate(selected_points):
        print(idx, p)
        df.loc[idx, "日期"] = p["x"]
        df.loc[idx, "开盘价"] = p["open"]
        df.loc[idx, "收盘价"] = p["close"]
        df.loc[idx, "最高价"] = p["high"]
        df.loc[idx, "最低价"] = p["low"]

    st.dataframe(df)


# 显示图表
st.plotly_chart(fig, key="stock_chart", on_select=handle_selection)


# 模拟销售数据
data1 = {
    "Date": pd.date_range(start="2024-01-01", periods=100),
    "Sales": [i**2 + 50 + 10 * (i % 10) for i in range(100)],
}
df = pd.DataFrame(data1)

# 创建时间序列折线图
fig = px.scatter(df, x="Date", y="Sales")


# 显示图表并处理选择事件
def handle_selection():
    selected_points = st.session_state["sales_chart"].selection.points
    st.write("已选择的数据点:")
    df = pd.DataFrame(columns=["日期", "销售额"])

    for idx, p in enumerate(selected_points):
        df.loc[idx, "日期"] = p["x"]
        df.loc[idx, "销售额"] = p["y"]

    st.dataframe(df)


st.plotly_chart(fig, key="sales_chart", on_select=handle_selection)

# 使用 st.cache_data 缓存数据加载
@st.cache_data(ttl=3600)  # 缓存 1 小时
def fetch_data(api_url):
    response = requests.get(api_url)
    data1 = response.json()
    df = pd.DataFrame(data1)
    return df

# 用户界面部分
st.title("使用 st.cache_data 缓存数据加载")
api_url = "https://jsonplaceholder.typicode.com/posts"
df = fetch_data(api_url)
st.write(df)
# 初始化页面索引
if "page_index" not in st.session_state:
    st.session_state.page_index = 0


# 页面1：数据输入
def page1():
    st.title("页面1：数据输入")
    st.session_state.user_input = st.text_input("请输入一些数据")
    if st.button("下一步"):
        st.session_state.page_index = 1
        st.rerun()


# 页面2：数据处理
def page2():
    st.title("页面2：数据处理")
    st.write("你在页面1输入的数据是：", st.session_state.user_input)
    if st.button("返回"):
        st.session_state.page_index = 0
        st.rerun()


# 根据页面索引显示相应的页面
if st.session_state.page_index == 0:
    page1()
else:
    page2()



# 示例数据
df = pd.DataFrame({
    "Name": ["Alice", "Bob", "Charlie"],
    "Age": [25, 30, 35],
    "Country": ["USA", "UK", "Canada"]
})

# 可编辑的数据表格
edited_df = st.data_editor(df, use_container_width=True)

st.write("你编辑后的数据：")
st.dataframe(edited_df)

if "status01" not in st.session_state:
    st.session_state.status01 = False

if "status02" not in st.session_state:
    st.session_state.status02 = False


def spider01():
    """模拟数据采集01"""
    while True:
        print("数据采集01...")
        time.sleep(3)


def spider02():
    """模拟数据采集02"""
    while True:
        print("数据采集02...")
        time.sleep(3)


st.title("采集管理")

spider_data = pd.DataFrame(
    {
        "ID": [1, 2],
        "名称": ["采集01", "采集02"],
        "状态": [False, False],
    }
)

spiders = st.data_editor(
    spider_data,
    width=500,
    num_rows="dynamic",
    disabled=["ID", "名称"],
)

status01 = spiders.iloc[0, 2]
status02 = spiders.iloc[1, 2]

if status01 != st.session_state.status01:
    if status01:  # 启动
        print("启动采集01")
        spider01_proc = multiprocessing.Process(target=spider01)
        spider01_proc.daemon = True
        spider01_proc.start()
        st.session_state.proc01 = spider01_proc
    else:
        print("停止采集01")
        st.session_state.proc01.terminate()
        st.session_state.proc01.join()

    st.session_state.status01 = status01

if status02 != st.session_state.status02:
    if status02:  # 启动
        print("启动采集02")
        spider02_proc = multiprocessing.Process(target=spider02)
        spider02_proc.daemon = True
        spider02_proc.start()
        st.session_state.proc02 = spider02_proc
    else:
        print("停止采集02")
        st.session_state.proc02.terminate()
        st.session_state.proc02.join()

    st.session_state.status02 = status02





uploaded_file = st.file_uploader("Choose a file",type=['png','csv'],accept_multiple_files=True)
for i in uploaded_file:
    if i is not None:
        st.write(i.name)
        df = pd.read_csv(i)
        st.subheader('DataFrame')
        st.write(df)
        st.subheader('Descriptive Statistics')
        st.write(df.describe())
    else:
        st.info('☝️ Upload a CSV file')


@st.cache_data
def convert_df(df):
    # 缓存转换结果，避免每次重新计算
    return df.to_csv()
df = pd.DataFrame({"col1": [1, 2, 3], "col2": ["a", "b", "c"]})
csv_data = convert_df(df)

st.download_button(
    label="下载 CSV",
    data=csv_data,
    file_name="data.csv",
    mime="text/csv",
)




source = data.seattle_weather()

scale = alt.Scale(
    domain=["sun", "fog", "drizzle", "rain", "snow"],
    range=["#e7ba52", "#a7a7a7", "#aec7e8", "#1f77b4", "#9467bd"],
)
color = alt.Color("weather:N", scale=scale)

# We create two selections:
# - a brush that is active on the top panel
# - a multi-click that is active on the bottom panel
brush = alt.selection_interval(encodings=["x"])
click = alt.selection_point(encodings=["color"])

# Top panel is scatter plot of temperature vs time
points = (
    alt.Chart()
    .mark_point()
    .encode(
        alt.X("monthdate(date):T", title="Date"),
        alt.Y(
            "temp_max:Q",
            title="Maximum Daily Temperature (C)",
            scale=alt.Scale(domain=[-5, 40]),
        ),
        color=alt.condition(brush, color, alt.value("lightgray")),
        size=alt.Size("precipitation:Q", scale=alt.Scale(range=[5, 200])),
    )
    .properties(width=550, height=300)
    .add_params(brush)
    .transform_filter(click)
)

# Bottom panel is a bar chart of weather type
bars = (
    alt.Chart()
    .mark_bar()
    .encode(
        x="count()",
        y="weather:N",
        color=alt.condition(click, color, alt.value("lightgray")),
    )
    .transform_filter(brush)
    .properties(
        width=550,
    )
    .add_params(click)
)

chart = alt.vconcat(points, bars, data=source, title="Seattle Weather: 2012-2015")

tab1, tab2 = st.tabs(["Streamlit theme (default)", "Altair native theme"])

with tab1:
    st.altair_chart(chart, theme="streamlit", use_container_width=True)
with tab2:
    st.altair_chart(chart, theme=None, use_container_width=True)



st.caption("A caption with _italics_ :blue[colors] and emojis :sunglasses:")
df2 = pd.DataFrame(
     np.random.randn(100, 3),
     columns=['a', 'b', 'c'])
c = alt.Chart(df2).mark_circle().encode(
     x='a', y='b', size='c', color='c', tooltip=['a', 'b', 'c'])
st.write(c)
if "hello" not in st.session_state:
    st.session_state.hello = False

if st.button("Say hello"):
    
    st.session_state.hello=True
if st.session_state.hello==True:
    st.write("Hello")
else:
    st.write("good")
st.markdown("# 不好")
df = pd.read_csv("data.csv")
st.write(df)
df=df.head(10)
st.bar_chart(df.head(100),x='Sales Person',y="Boxes Shipped")
date = st.date_input("Pick a date")
df=df.set_index('Country')

#st.data_input
#st.write
#st.markdown
#st.bar_chart
#st.radio df.set_index("") st.multiselect("Note",list(df.index)) set one column of data as parameter
#data.sort_index(),data.T.reset_index()  #the condifferent motif in all SMILES 
pets=(1,2,3)
st.error(list(df.index).index("Australia"))
st.error(df.index)
pet = st.radio("Pick a pet",list(df.index),index=list(df.index).index("Australia"))
st.markdown(f"you choose {pet}")


@st.cache_data
def get_UN_data():
    AWS_BUCKET_URL = "https://streamlit-demo-data.s3-us-west-2.amazonaws.com"
    df = pd.read_csv(AWS_BUCKET_URL + "/agri.csv.gz")
    return df.set_index("Region")

try:
    df = get_UN_data()
    countries = st.multiselect(
        "Choose countries", list(df.index), ["China", "United States of America"]
    )
    if not countries:
        st.error("Please select at least one country.")
    else:
        data = df.loc[countries]
        st.error(data)
        data /= 1000000.0
        st.subheader("Gross agricultural production ($B)")
        st.dataframe(data.sort_index())

        data = data.T.reset_index()
        st.error(data)
        data = pd.melt(data, id_vars=["index"]).rename(
            columns={"index": "year", "value": "Gross Agricultural Product ($B)"}
        )
        st.dataframe(data)
        chart = (
            alt.Chart(data)
            .mark_area(opacity=0.7)
            .encode(
                x="year:T",
                y=alt.Y("Gross Agricultural Product ($B):Q", stack=None),
                color="Region:N",
            )
        )
        st.altair_chart(chart, use_container_width=True)
except :
    st.error(f"This demo requires internet access. Connection error: ")
import streamlit as st
import pandas as pd
import altair as alt



import streamlit as st
import pandas as pd
import altair as alt

# 模拟数据：不同 SMILES 中 motif 不完全一致
data = pd.DataFrame({
    "SMILES": [
        "C1=CC=CC=C1", "C1=CC=CC=C1", "C1=CC=CC=C1",             # mol_1: A, B, C
        "C1CCCCC1", "C1CCCCC1",                                  # mol_2: B, D
        "CC(=O)OC1=CC=CC=C1C(=O)O", "CC(=O)OC1=CC=CC=C1C(=O)O",   # mol_3: A, E
        "CCN(CC)CC", "CCN(CC)CC", "CCN(CC)CC",                   # mol_4: B, C, F
        "C1CNCCC1", "C1CNCCC1",                                  # mol_5: A, F
        "CC(C)CC1=CC=C(C=C1)C(C)C(=O)O", "CC(C)CC1=CC=C(C=C1)C(C)C(=O)O"  # mol_6: D, E
    ],
    "Motif": [
        "A", "B", "C",
        "B", "D",
        "A", "E",
        "B", "C", "F",
        "A", "F",
        "D", "E"
    ],
    "Confidence": [
        0.92, 0.75, 0.65,
        0.80, 0.60,
        0.78, 0.68,
        0.85, 0.70, 0.55,
        0.73, 0.50,
        0.62, 0.67
    ]
})
# 所有 motif 列表
motif_list = sorted(data["Motif"].unique().tolist())

# 多选 motif（用户交互）
selected_motifs = st.multiselect("🎯 Select motifs to show", motif_list, default=motif_list)

# 过滤：只保留选中的 motif
filtered = data[data["Motif"].isin(selected_motifs)]

# 折线图 + 点图

import altair as alt

# 面积图（可带透明度）
area = alt.Chart(filtered).mark_area(opacity=0.3).encode(
    x=alt.X("SMILES:N", title="SMILES"),
    y=alt.Y("Confidence:Q", title="Confidence", scale=alt.Scale(domain=[0, 1])),
    color=alt.Color("Motif:N", legend=alt.Legend(title="Motif")),
    tooltip=["SMILES", "Motif", "Confidence"]
)

chart = area.properties(
    width=700,
    height=400,
    title="📊 Motif Confidence in SMILES (Area Chart)"
).configure_axisX(labelAngle=25)

st.altair_chart(chart, use_container_width=True)


