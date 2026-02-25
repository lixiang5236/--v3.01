import streamlit as st
import pandas as pd
from wordcloud import WordCloud
import matplotlib.pyplot as plt
import re
from pyecharts.charts import Map
from pyecharts import options as opts
from pyecharts.globals import CurrentConfig
from streamlit_echarts import st_pyecharts
import webbrowser
import os

# 注册地图资源
CurrentConfig.ONLINE_HOST = "https://assets.pyecharts.org/assets/"

# 自动尝试编码读取数据

def read_data(file_path='predict_result/prediction_results.csv'):
    encodings_to_try = ['utf-8-sig', 'utf-8', 'gb18030', 'gbk']
    for enc in encodings_to_try:
        try:
            df = pd.read_csv(file_path, encoding=enc)
            return df, enc
        except Exception:
            continue
    st.error("❌ 所有尝试的编码都失败了，请检查文件编码。")
    return None, None

# 绘制词云
def plot_wordcloud(data):
    if 'tokenized_comment' not in data.columns:
        st.warning("数据中缺少 'tokenized_comment' 列，无法生成词云。")
        return
    text = " ".join(data['tokenized_comment'].dropna().astype(str))
    wordcloud = WordCloud(font_path='simhei.ttf', background_color='white').generate(text)
    plt.figure(figsize=(10, 6))
    plt.imshow(wordcloud, interpolation='bilinear')
    plt.axis('off')
    st.pyplot(plt)

# 提取地点信息
def extract_location(text):
    match = re.search(r'来自来自(.*)', str(text))
    if match:
        return match.group(1).strip()
    return None

# 完整省份标准化函数
def normalize_province(name):
    if not name:
        return None
    name = name.strip()
    province_map = {
        '北京': '北京市', '天津': '天津市', '上海': '上海市', '重庆': '重庆市',
        '河北': '河北省', '山西': '山西省', '辽宁': '辽宁省', '吉林': '吉林省', '黑龙江': '黑龙江省',
        '江苏': '江苏省', '浙江': '浙江省', '安徽': '安徽省', '福建': '福建省', '江西': '江西省', '山东': '山东省',
        '河南': '河南省', '湖北': '湖北省', '湖南': '湖南省', '广东': '广东省', '海南': '海南省',
        '四川': '四川省', '贵州': '贵州省', '云南': '云南省', '陕西': '陕西省', '甘肃': '甘肃省',
        '青海': '青海省', '台湾': '台湾省',
        '内蒙古': '内蒙古自治区', '广西': '广西壮族自治区', '西藏': '西藏自治区',
        '宁夏': '宁夏回族自治区', '新疆': '新疆维吾尔自治区',
        '香港': '香港特别行政区', '澳门': '澳门特别行政区'
    }
    for key in province_map:
        if name.startswith(key):
            return province_map[key]
    return name  # 默认返回原始名（防止未匹配）

# 绘制地理热力图并生成 HTML 文件和跳转链接
def plot_heatmap(data):
    if 'time_location' not in data.columns:
        st.warning("数据中缺少 'time_location' 列，无法生成热力图。")
        return

    data['location'] = data['time_location'].apply(extract_location)
    data['location_norm'] = data['location'].apply(normalize_province)
    data = data.dropna(subset=['location_norm'])

    location_counts = data['location_norm'].value_counts().reset_index()
    location_counts.columns = ['location', 'count']

    if location_counts.empty:
        st.warning("未提取到有效的地理位置。")
        return

    map_chart = (
        Map()
        .add("不同地域评论数", [list(z) for z in zip(location_counts['location'], location_counts['count'])], maptype="china",label_opts=opts.LabelOpts(is_show=True), is_map_symbol_show=True)
        .set_series_opts(label_opts=opts.LabelOpts(is_show=True))
        .set_global_opts(
        visualmap_opts=opts.VisualMapOpts(max_=800, is_piecewise=True),
        title_opts=opts.TitleOpts(title="地域热力图"),
    )
    )

    html_path = "map_output.html"
    map_chart.render(html_path)

    st.success("✅ 地域热力图已生成 HTML 文件")
   

    # 添加按钮来打开 HTML 文件
    if st.button("🌐 点击这里在浏览器中打开地图"):
        webbrowser.open(f"file://{os.path.abspath(html_path)}")


# 主程序
def main():
    st.title("📈 评论信息图表")
    data, encoding_used = read_data()
    if data is not None:
        with st.expander("📌 热点词云图", expanded=True):
            st.success(f"成功加载数据，使用编码：{encoding_used}")

           # st.subheader("📌 热点词云图")
            plot_wordcloud(data)
        with st.expander("📍 地域热力图", expanded=True):
            #st.subheader("📍 地域热力图")
            plot_heatmap(data)

if __name__ == "__main__":
    main()