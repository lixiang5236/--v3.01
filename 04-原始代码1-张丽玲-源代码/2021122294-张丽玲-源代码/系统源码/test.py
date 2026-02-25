from pyecharts.charts import Map
import pyecharts.options as opts

# 模拟数据：地点与相应的数据（例如负面情绪的分数）
location_data = [
    ("北京", 100),
    ("上海", 80),
    ("广州", 60),
    ("深圳", 90),
    # 其他城市数据
]

# 创建 Map 图表
def plot_map(location_data):
    map_chart = Map()
    map_chart.add("负面情绪", location_data, "china")
    map_chart.set_global_opts(
        title_opts=opts.TitleOpts(title="中国城市负面情绪热力图"),
        visualmap_opts=opts.VisualMapOpts(min_=0, max_=100, is_calculable=True)
    )
    map_chart.render_notebook()  # 在 Jupyter Notebook 中显示图表

plot_map(location_data)
