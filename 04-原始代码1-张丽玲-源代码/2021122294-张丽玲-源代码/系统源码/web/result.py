import pandas as pd
import matplotlib.pyplot as plt
import streamlit as st
import matplotlib.dates as mdates
import altair as alt

# --- Matplotlib 字体设置 ---
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

# --- 加载CSV ---

def load_csv_with_encoding(file_path):
    encodings = ['utf-8-sig', 'utf-8', 'gb18030', 'gbk']
    for enc in encodings:
        try:
            df = pd.read_csv(file_path, encoding=enc)
            return df
        except Exception:
            continue
    raise ValueError("文件编码无法识别")

# --- 情绪趋势 Altair ---
def plot_emotion_trend(df, time_interval='1d'):
    df = df.copy() 
    df['event_created_at'] = pd.to_datetime(df['event_created_at'], errors='coerce')
    rule_map = {'1h': 'H', '3h': '3H', '1d': 'D', '3d': '3D'}

    df['time_bucket'] = df['event_created_at'].dt.floor(rule_map[time_interval])
    grouped = df.groupby(['time_bucket', 'predicted_emotion']).size().reset_index(name='count')

    full_time_range = pd.date_range(df['event_created_at'].min().floor(rule_map[time_interval]),
                                    df['event_created_at'].max().ceil(rule_map[time_interval]),
                                    freq=rule_map[time_interval])

    all_emotions = df['predicted_emotion'].unique()
    full_idx = pd.MultiIndex.from_product([full_time_range, all_emotions], names=['time_bucket', 'predicted_emotion'])
    merged = pd.merge(full_idx.to_frame(index=False), grouped, on=['time_bucket', 'predicted_emotion'], how='left')
    merged['count'] = merged['count'].fillna(0)
    merged['cumulative'] = merged.groupby('predicted_emotion')['count'].cumsum()

    chart = alt.Chart(merged).mark_area(opacity=0.7).encode(
        x=alt.X('time_bucket:T', title='时间'),
        y=alt.Y('cumulative:Q', title='累计情绪数量', stack='zero'),
        color=alt.Color('predicted_emotion:N', title='情绪类别')
    ).properties(
        width=850,
        height=400,
        title=f"情绪累计趋势图（粒度：{time_interval}）"
    )
    return chart


# --- 优化：风险等级变化 ---
def plot_risk_level(df_score):
    fig, ax = plt.subplots(figsize=(14, 6), dpi=200)

    # 折线
    ax.plot(df_score['time'], df_score['risk_score'], color='blue', linewidth=2)
    # 阴影
    ax.fill_between(df_score['time'], 0, df_score['risk_score'], color='blue', alpha=0.2)

    # —— 调整：更多标注，更小字体
    n = len(df_score)
    gap = max(n // 30, 1)  # 大约每隔 3%左右的点加一个（比之前 10% 更密）

    for idx, row in df_score.iterrows():
        if idx % gap == 0:
            ax.text(row['time'], row['risk_score'] + 0.015,  # 稍微小一点间距
                    row['risk_level'], ha='center', va='bottom', fontsize=7, rotation=30)

    # —— 图形基础信息
    ax.set_title('📈 风险等级变化', fontsize=16)
    ax.set_xlabel('时间')
    ax.set_ylabel('风险得分')
    ax.grid(True, linestyle='--', alpha=0.6)

    # —— 日期横坐标美化
    ax.xaxis.set_major_locator(mdates.AutoDateLocator())
    ax.xaxis.set_major_formatter(mdates.DateFormatter('%Y-%m-%d'))
    fig.autofmt_xdate()
    plt.tight_layout()

    return fig


# --- 优化：舆情阶段变化（转折点筛选）---
def plot_opinion_phases(df_score):
    fig, ax = plt.subplots(figsize=(14, 6), dpi=200)
    colors = {'萌芽期':'green', '爆发期':'red', '持续期':'orange', '消退期':'blue'}

    ax.plot(df_score['time'], df_score['risk_score'], color='purple', label='风险得分')
    ax.fill_between(df_score['time'], 0, df_score['risk_score'], color='purple', alpha=0.2)

    # 绘制阶段变化
    for phase in df_score['phase'].unique():
        phase_data = df_score[df_score['phase'] == phase]
        ax.scatter(phase_data['time'], phase_data['risk_score'], color=colors.get(phase, 'gray'), label=phase, s=30)

    # 绘制转折文字（过滤小变化）
    for i in range(1, len(df_score)):
        if df_score.iloc[i]['phase'] != df_score.iloc[i-1]['phase']:
            if abs(df_score.iloc[i]['risk_score'] - df_score.iloc[i-1]['risk_score']) > 0.05:
                ax.axvline(df_score.iloc[i]['time'], color='gray', linestyle='--', alpha=0.5)
                ax.text(df_score.iloc[i]['time'], df_score.iloc[i]['risk_score']+0.02,
                        f"{df_score.iloc[i-1]['phase']}→{df_score.iloc[i]['phase']}",
                        rotation=90, va='bottom', ha='center', fontsize=8)

    ax.set_title('📊 舆情阶段变化及转折')
    ax.set_xlabel('时间')
    ax.set_ylabel('风险得分')
    ax.grid(True, linestyle='--', alpha=0.6)
    ax.legend()
    ax.xaxis.set_major_locator(mdates.AutoDateLocator())
    ax.xaxis.set_major_formatter(mdates.DateFormatter('%Y-%m-%d'))
    fig.autofmt_xdate()
    plt.tight_layout()
    return fig

# --- 绘制情绪累计趋势 ---
def plot_emotion_trend(df, time_interval='1d'):
    df['event_created_at'] = pd.to_datetime(df['event_created_at'], errors='coerce')
    time_rule = {'1h':'H', '3h':'3H', '1d':'D', '3d':'3D'}
    df['time_bucket'] = df['event_created_at'].dt.floor(time_rule.get(time_interval, '1D'))

    grouped = df.groupby(['time_bucket', 'predicted_emotion']).size().reset_index(name='count')

    full_range = pd.date_range(df['event_created_at'].min().floor(time_rule[time_interval]),
                               df['event_created_at'].max().ceil(time_rule[time_interval]),
                               freq=time_rule[time_interval])

    all_emotions = df['predicted_emotion'].unique()
    full_idx = pd.MultiIndex.from_product([full_range, all_emotions], names=['time_bucket', 'predicted_emotion'])
    merged = pd.merge(full_idx.to_frame(index=False), grouped, on=['time_bucket', 'predicted_emotion'], how='left')
    merged['count'] = merged['count'].fillna(0)
    merged['cumulative'] = merged.groupby('predicted_emotion')['count'].cumsum()

    chart = alt.Chart(merged).mark_area(opacity=0.7).encode(
        x='time_bucket:T',
        y=alt.Y('cumulative:Q', stack='zero'),
        color='predicted_emotion:N'
    ).properties(
        width=850,
        height=400,
        title=f'情绪累计趋势图（粒度: {time_interval}）'
    )
    return chart
def main():
    #st.set_page_config(page_title="📈 舆情分析可视化", layout="wide")
    st.title("📈 舆情分析结果可视化")

    try:
        df_score = load_csv_with_encoding('predict_result/risk_analysis_with_phases.csv')
        df_score['time'] = pd.to_datetime(df_score['time'])

        df_pred = load_csv_with_encoding('predict_result/prediction_results.csv')

        # --- 左边显示当前整体状态
        with st.sidebar:
            with st.expander("🎯参数选择",expanded=False):
            

        
                emotions = st.multiselect(
                    "🎯 选择情绪类型分析",
                    df_pred['predicted_emotion'].unique(),
                    default=['关心', '怀疑', '鼓励']
                    # default=['关心', '怀疑', '鼓励',"愤怒","安慰","抱怨","恐慌"]
                )
                time_interval = st.selectbox("🕒 选择时间粒度", ['1h', '3h', '1d', '3d'], index=2)

        # --- 主界面，使用 Tabs
        tab1, tab2, tab3 = st.tabs(["📈 情绪累计趋势", "📉 风险等级变化", "🔄 舆情阶段转折"])

        # --- Tab1: 情绪累计趋势
        with tab1:
            with st.expander("📈 情绪累计趋势",expanded=True):
                
                current_risk_level = df_score['risk_level'].iloc[-1]
                current_phase = df_score['phase'].iloc[-1]
                phase_names = ['萌芽期', '爆发期', '持续期', '消退期']
                current_phase_name = phase_names[int(current_phase)] if str(current_phase).isdigit() else current_phase

                st.info(f"🛡 当前舆情安全等级：**{current_risk_level}**")
                st.info(f"🌟 当前舆情阶段：**{current_phase_name}**")
                if emotions:
                    filtered_df = df_pred[df_pred['predicted_emotion'].isin(emotions)]
                    if not filtered_df.empty:
                        emotion_chart = plot_emotion_trend(filtered_df, time_interval)
                        st.altair_chart(emotion_chart, use_container_width=True)
                    else:
                        st.warning("⚠️ 当前选择下没有符合的情绪数据")
                else:
                    st.warning("⚠️ 请至少选择一个情绪类别进行分析")

        # --- Tab2: 风险等级变化
        with tab2:
            with st.expander("🛡 风险等级变化趋势",expanded=True):
          
                fig_risk_level = plot_risk_level(df_score)
                st.pyplot(fig_risk_level)

        # --- Tab3: 舆情阶段变化
        with tab3:
            with st.expander("🔄 舆情阶段变化与转折点",expanded=True):
            
                fig_opinion_phase = plot_opinion_phases(df_score)
                st.pyplot(fig_opinion_phase)

                st.subheader("📊 阶段统计")
                phase_count_df = df_score['phase'].value_counts().rename('数量').to_frame()
                st.dataframe(phase_count_df)

    except FileNotFoundError:
        st.error("❌ 找不到需要分析的文件，请确认文件存在！")
    except Exception as e:
        st.error(f"❌ 出现错误：{e}")

# --- 运行 ---
if __name__ == "__main__":
    main()
