
import pandas as pd
import joblib
import os
import re
import numpy as np
import matplotlib.pyplot as plt
import streamlit as st
import plotly.express as px
from sklearn.preprocessing import LabelEncoder
from sklearn.naive_bayes import GaussianNB

# 设置 matplotlib 中文字体
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

# --- 常量区 ---
MODEL_PATH = "model/best_model_Random_Forest.pkl"
VECTORIZER_PATH = "model/tfidf_vectorizer.pkl"
DATA_PATH = "data/weibo_comments.csv"
OUTPUT_DIR = "predict_result"
PREDICT_RESULT_PATH = os.path.join(OUTPUT_DIR, "prediction_results.csv")

NEGATIVE_WEIGHTS = {
    '愤怒': 0.9, '怀疑': 0.7, '抱怨': 0.6, '恐慌': 1.0, '焦虑': 0.8,
    '安慰': 0.3, '同情': 0.3, '关心': 0.2, '鼓励': 0.1, '惊讶': 0.4
}

# --- 工具函数 ---
def ensure_dir(directory):
    if not os.path.exists(directory):
        os.makedirs(directory)

def load_model_and_vectorizer(model_path, vectorizer_path):
    model = joblib.load(model_path)
    vectorizer = joblib.load(vectorizer_path)
    return model, vectorizer

def predict_emotions(model, vectorizer, comments):
    X = vectorizer.transform(comments)
    return model.predict(X)

def load_data(filepath):
    df = pd.read_csv(filepath, encoding='utf-8-sig')
    if 'time' not in df.columns:
        st.error("数据中缺少'time'列")
        return None
    df['time'] = pd.to_datetime(df['time'])
    return df

def compute_risk_scores(df, high_thresh, mid_thresh, interval='1d'):
    df['score'] = df['emotion'].apply(lambda x: NEGATIVE_WEIGHTS.get(x, 0))
    timestamps = pd.date_range(df['timestamp'].min(), df['timestamp'].max(), freq=interval)
    results = []
    max_spread_speed = df.groupby(pd.Grouper(key='timestamp', freq=interval)).size().quantile(0.95)

    for i, t in enumerate(timestamps):
        prev_t = timestamps[i-1] if i > 0 else t - pd.Timedelta(interval)
        current = df[(df['timestamp'] > prev_t) & (df['timestamp'] <= t)]
        history = df[df['timestamp'] <= t]

        spread_speed = len(current)
        spread_norm = min(spread_speed / max_spread_speed, 1.0)
        neg_growth_norm = min((current['score'].sum() / len(current)) / max(NEGATIVE_WEIGHTS.values()), 1.0) if len(current) > 0 else 0
        neg_weight_ratio = history['score'].sum() / len(history) if len(history) > 0 else 0

        risk_score = 0.55 * neg_growth_norm + 0.45 * neg_weight_ratio

        if risk_score > high_thresh:
            risk_level = '高风险'
        elif risk_score > mid_thresh:
            risk_level = '中风险'
        else:
            risk_level = '低风险'

        results.append({
            'time': t,
            'spread_speed': spread_speed,
            'spread_speed_norm': spread_norm,
            'negative_growth_rate_norm': neg_growth_norm,
            'negative_weighted_ratio': neg_weight_ratio,
            'risk_score': risk_score,
            'risk_level': risk_level
        })

    return pd.DataFrame(results)

def extract_phase_features(df, window=3):
    features = []
    for i in range(len(df)):
        cur = {
            'risk_score': df.iloc[i]['risk_score'],
            'negative_growth': df.iloc[i]['negative_growth_rate_norm'],
            'spread_speed': df.iloc[i]['spread_speed_norm']
        }
        if i >= window:
            window_df = df.iloc[i-window:i]
            cur.update({
                'mean_risk': window_df['risk_score'].mean(),
                'risk_change': df.iloc[i]['risk_score'] - df.iloc[i-1]['risk_score'],
                'max_growth': window_df['negative_growth_rate_norm'].max(),
                'acceleration': df.iloc[i]['negative_growth_rate_norm'] - df.iloc[i-1]['negative_growth_rate_norm']
            })
        else:
            cur.update({'mean_risk': cur['risk_score'], 'risk_change': 0, 'max_growth': cur['negative_growth'], 'acceleration': 0})
        features.append(cur)
    return pd.DataFrame(features)

def label_phases(df):
    labels = []
    for i, row in df.iterrows():
        if row['risk_score'] > 0.5 and row['acceleration'] > 0.1 and row['negative_growth'] > 0.6:
            labels.append('爆发期')
        elif row['risk_score'] < 0.3 and row['risk_change'] < -0.05 and row['negative_growth'] < 0.4:
            labels.append('消退期')
        elif row['risk_score'] > 0.4 and abs(row['risk_change']) < 0.05:
            labels.append('持续期')
        else:
            labels.append('萌芽期')
    return labels

def analyze_public_opinion_phase(df):
    features = extract_phase_features(df)
    phases = label_phases(features)
    df['phase'] = phases
    return df

def plot_risk_trend(df):
    fig, axs = plt.subplots(2, 1, figsize=(12, 8))
    axs[0].plot(df['time'], df['negative_growth_rate_norm'], label='负面增长', color='red')
    axs[0].plot(df['time'], df['spread_speed_norm'], label='传播速度', color='orange')
    axs[0].plot(df['time'], df['negative_weighted_ratio'], label='负面比例', color='green')
    axs[0].legend()
    axs[0].grid()
    axs[1].plot(df['time'], df['risk_score'], color='purple')
    axs[1].grid()
    plt.tight_layout()
    return fig

def plot_opinion_phases(df):
    fig, ax = plt.subplots(figsize=(12, 6))
    ax.plot(df['time'], df['risk_score'], color='purple', label='风险得分', linewidth=2)

    # 定义颜色映射
    colors = {'萌芽期':'green', '爆发期':'red', '持续期':'orange', '消退期':'blue'}

    # 不同阶段用不同颜色的点
    for phase in df['phase'].unique():
        phase_data = df[df['phase'] == phase]
        ax.scatter(phase_data['time'], phase_data['risk_score'], color=colors.get(phase, 'gray'), label=phase, s=50)

    # 标注阶段变化点
    for i in range(1, len(df)):
        if df.iloc[i]['phase'] != df.iloc[i-1]['phase']:
            change_time = df.iloc[i]['time']
            from_phase = df.iloc[i-1]['phase']
            to_phase = df.iloc[i]['phase']
            transition_text = f"{from_phase} ➔ {to_phase}"

            # 画竖线 + 标文字
            ax.axvline(change_time, color='gray', linestyle='--', alpha=0.5)
            ax.text(change_time, df.iloc[i]['risk_score'] + 0.02, transition_text,
                    rotation=90, verticalalignment='bottom', horizontalalignment='center', fontsize=9, color='black')

    ax.set_xlabel("时间")
    ax.set_ylabel("风险得分")
    ax.set_title("📊 舆情阶段变化与转折点")
    ax.grid(True, linestyle='--', alpha=0.6)
    ax.legend()
    plt.tight_layout()
    return fig




def interactive_select_data(df):
    df['date'] = df['time'].dt.date
    grouped = df.groupby('date').size().reset_index(name='count')

    # --- 左边栏放参数 ---
    with st.sidebar:
        st.header("🔧 筛选条件")

        min_date = grouped['date'].min()
        max_date = grouped['date'].max()

        start_date, end_date = st.slider(
            "📆 选择时间段",
            min_value=min_date,
            max_value=max_date,
            value=(min_date, max_date),
            format="YYYY-MM-DD"
        )

    # --- 根据滑动条选出的数据 ---
    mask = (df['time'].dt.date >= start_date) & (df['time'].dt.date <= end_date)
    selected_df = df[mask]

    # --- 左边栏展示选中数据条数 ---
    with st.sidebar:
        st.success(f"✅ 已选 {len(selected_df)} 条评论\n\n时间段：{start_date} ~ {end_date}")

    # --- 主页面画柱状图 ---
    fig = px.bar(grouped, x='date', y='count', title='📅 评论数量随时间变化（柱状图）')

    fig.update_layout(
        xaxis=dict(
            rangeslider=dict(visible=True),
            type="date"
        ),
        yaxis_title="评论数量",
        xaxis_title="日期",
    )

    st.plotly_chart(fig, use_container_width=True)

    return selected_df



def main():
    #st.set_page_config(page_title="📈 微博情绪风险分析", layout="wide")  # 必须第一个streamlit指令
    st.title("📈 微博评论情绪预测与风险分析")
    
    ensure_dir(OUTPUT_DIR)

    df = load_data(DATA_PATH)
    if df is None:
        return

    # ---- 🔧 左侧栏参数设置 ----
    with st.sidebar:
        with st.expander("🛠️ 参数设置", expanded=False):
       

            # 1. 风险分数阈值
            high_thresh = st.slider("高风险阈值", 0.5, 1.0, 0.5, 0.05)
            mid_thresh = st.slider("中风险阈值", 0.1, 0.9, 0.35, 0.05)

            # 2. 时间粒度
            interval = st.selectbox("时间粒度", ['1h', '3h', '1d', '3d'], index=3)

            # 3. 时间区间选择
            df['date'] = df['time'].dt.date
            min_date, max_date = df['date'].min(), df['date'].max()

            start_date, end_date = st.slider(
                "选择时间段",
                min_value=min_date,
                max_value=max_date,
                value=(min_date, max_date),
                format="YYYY-MM-DD"
            )

            mask = (df['date'] >= start_date) & (df['date'] <= end_date)
            selected_df = df[mask]

            st.markdown("---")
            st.caption(f"✅ 当前选中了 {len(selected_df)} 条评论数据")
            #st.info(f"⏰ 时间范围：{start_date} ~ {end_date}")
    #st.subheader("📅 评论数量趋势")
    with st.expander(" 模型数据选择和预测", expanded=True):
        grouped = selected_df.groupby('date').size().reset_index(name='count')

        fig = px.bar(grouped, x='date', y='count', title='评论数量变化')
        fig.update_layout(
            xaxis_title="日期",
            yaxis_title="评论数量",
            xaxis=dict(
                rangeslider=dict(visible=True),
                type="date"
            )
        )
        st.plotly_chart(fig, use_container_width=True)
        
        # ---- 🔮 开始预测与保存阶段 ----
        if not selected_df.empty and st.button("🔮 开始预测并保存舆情阶段数据"):
            try:
                model, vectorizer = load_model_and_vectorizer(MODEL_PATH, VECTORIZER_PATH)

                candidates = ['tokenized_comment', 'main_comment', 'comment', 'text']
                comment_col = next((col for col in candidates if col in selected_df.columns), None)
                if comment_col is None:
                    st.error("找不到评论列")
                    return

                # 情绪预测
                selected_df['predicted_emotion'] = predict_emotions(model, vectorizer, selected_df[comment_col].fillna('').astype(str))

                # 保存预测数据
                selected_df.to_csv(PREDICT_RESULT_PATH, encoding='utf-8-sig', index=False)
                st.success(f"🎯 情绪预测完成，保存到 {PREDICT_RESULT_PATH}")

                # 风险得分计算 + 阶段划分
                emotion_df = selected_df[['time', 'predicted_emotion']].rename(columns={'time': 'timestamp', 'predicted_emotion': 'emotion'})
                df_score = compute_risk_scores(emotion_df, high_thresh, mid_thresh, interval=interval)
                df_score = analyze_public_opinion_phase(df_score)

                # 保存阶段分析结果
                phase_result_path = os.path.join(OUTPUT_DIR, "risk_analysis_with_phases.csv")
                df_score.to_csv(phase_result_path, encoding='utf-8-sig', index=False)
                st.success(f"✅ 舆情阶段分析完成，已保存到 {phase_result_path}")

            except Exception as e:
                st.error(f"❌ 出现错误：{e}")


if __name__ == "__main__":
    main()
