import streamlit as st
import pandas as pd
from datetime import datetime, timedelta
import smtplib
from email.mime.text import MIMEText
import openai
def load_csv_with_encoding(file_path):
    encodings_to_try = ['utf-8-sig', 'utf-8', 'gb18030', 'gbk']
    for enc in encodings_to_try:
        try:
            df = pd.read_csv(file_path, encoding=enc)
            return df
        except UnicodeDecodeError:
            continue
    raise UnicodeDecodeError("所有编码方式都失败了，请检查文件编码。")
# 读取 CSV 文件
def read_risk_data():
    risk_data = load_csv_with_encoding('predict_result/risk_analysis_with_phases.csv')
    # 获取最后一行数据
    return risk_data.iloc[-1]

# 根据中风险的增长速率，判断是否需要升高风险
def check_growth_rate(risk_data):
    growth_rate = risk_data['negative_growth_rate_norm']
    if growth_rate > 0.6:
        return "高风险",growth_rate
    else:
        return "中风险",growth_rate

# 获取时间戳并计算下一次评估时间
def get_next_evaluation_time(current_time):
    try:
        # 如果是完整格式（带时分秒和+08:00时区）
        current_time_obj = datetime.strptime(current_time, "%Y-%m-%d %H:%M:%S+08:00")
    except ValueError:
        try:
            # 如果是只有年月日
            current_time_obj = datetime.strptime(current_time, "%Y-%m-%d")
        except ValueError:
            raise ValueError(f"无法识别的时间格式: {current_time}")

    # 评估时间 +1天
    next_evaluation_time = current_time_obj + timedelta(days=1)
    return next_evaluation_time.strftime("%Y-%m-%d %H:%M:%S")

# 中文情绪标签及对应的负面权重（可自定义）
NEGATIVE_WEIGHTS = {
    '愤怒': 0.9,
    '怀疑': 0.7,
    '抱怨': 0.6,
    '恐慌': 1.0,
    '焦虑': 0.8,
    '安慰': 0.3,
    '同情': 0.3,
    '关心': 0.2,
    '鼓励': 0.1,
    '惊讶': 0.4
}
# 获取高风险帖子的负面情绪得分
def calculate_negative_sentiment(post_content, emotion):
    # 如果情绪在 NEGATIVE_WEIGHTS 中，返回相应的权重值
    return NEGATIVE_WEIGHTS.get(emotion, 0.0)  # 默认返回 0.0 表示无负面情绪


# 输出全部帖子的负面得分
def get_all_negative_sentiment_posts():
    posts = load_csv_with_encoding('predict_result/prediction_results.csv')
    posts['negative_sentiment'] = posts.apply(lambda row: calculate_negative_sentiment(row['event_text'], row['predicted_emotion']), axis=1)
    emotion_total  = posts['predicted_emotion'].value_counts()
    top_emotion = emotion_total.idxmax()
    top_count = emotion_total.max()
    return posts[['weibo_id', 'event_text', 'negative_sentiment']],top_emotion


# 统计每个 weibo_id 的负面情绪占比得分
def get_negative_sentiment_statistics():
    posts =load_csv_with_encoding('predict_result/prediction_results.csv')
    posts['negative_sentiment'] = posts.apply(lambda row: calculate_negative_sentiment(row['event_text'], row['predicted_emotion']), axis=1)
    grouped = posts.groupby('weibo_id')
    negative_sentiment_total = grouped['negative_sentiment'].sum()
    all_sentiment_total = grouped['negative_sentiment'].count() * 1.0
    negative_sentiment_percentage = negative_sentiment_total / all_sentiment_total
    negative_sentiment_percentage_df = negative_sentiment_percentage.reset_index(name='negative_sentiment_percentage')

    # 合并数据以获取每个 weibo_id 对应的帖子内容
    merged_df = pd.merge(negative_sentiment_percentage_df, posts[['weibo_id', 'event_text']], on='weibo_id', how='left')
    # 去除重复的 weibo_id 对应的 event_text
    unique_text_df = merged_df.drop_duplicates(subset=['weibo_id'])
    return unique_text_df[['weibo_id', 'negative_sentiment_percentage', 'event_text']]


# 生成官方回复
api_key = "sk-TANddbL4KcuzrRbm3gFHSEZz9UYIjohJL1b3NPyRSLvBEN1b"
proxy_url = "https://new.yunai.link/v1"  # 修改为正确的端点

client = openai.OpenAI(
    api_key=api_key,
    base_url=proxy_url
)


def generate_official_reply(post_content, prompt):
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "你是一个有用的助手。"},
            {"role": "user", "content": prompt}
        ],
        temperature=0.7
    )
    return response.choices[0].message.content.strip()

# 发送邮件通知管理员
def send_warning_email(post_content,text):
    sender_email = "2401363404@qq.com"
    receiver_email = "zll_zilch@163.com"
    subject = "舆情高风险警告"
    body = f"舆情在高等风险。但当前增速过快，建议及时处理，目前负面新闻增加速率：{post_content}\n  已调用openai生成的策略：{text}\n建议您到微博网站：weibo.com 及时发布正面回复 "

    msg = MIMEText(body)
    msg['Subject'] = subject
    msg['From'] = sender_email
    msg['To'] = receiver_email

    # 设置SMTP服务器（使用SSL和465端口）
    try:
        #print("尝试连接到SMTP服务器...")
        mailserver= "smtp.qq.com"
        server = smtplib.SMTP_SSL(mailserver)
        
        #print("成功连接到SMTP服务器，开始登录...")
        server.login(sender_email, "fjudybycvyghdhgc")  # 使用QQ邮箱授权码
        #print("登录成功，开始发送邮件...")
        server.sendmail(sender_email, receiver_email, msg.as_string())
        server.quit()
        st.info( f"已发送警报邮件至管理员邮箱： {receiver_email}！")
    except Exception as e:
        print(f"邮件发送失败: {e}")
def send_warning_email1(post_content,selected_post,text):
    sender_email = "2401363404@qq.com"
    receiver_email = "zll_zilch@163.com"
    receiver_email = "zll_zilch@163.com"
    subject = "舆情中风险警告"
    body = f"舆情在中等风险。但当前增速过快，建议及时处理，目前负面新闻增加速率：{post_content}\n 当前负面情绪最高的帖子：{selected_post}\n 已调用openai生成的策略：{text}\n建议您到微博网站：weibo.com 及时发布正面回复 "

    msg = MIMEText(body)
    msg['Subject'] = subject
    msg['From'] = sender_email
    msg['To'] = receiver_email

    # 设置SMTP服务器（使用SSL和465端口）
    try:
        #print("尝试连接到SMTP服务器...")
        mailserver= "smtp.qq.com"
        server = smtplib.SMTP_SSL(mailserver)
        
        #print("成功连接到SMTP服务器，开始登录...")
        server.login(sender_email, "fjudybycvyghdhgc")  # 使用QQ邮箱授权码
        #print("登录成功，开始发送邮件...")
        server.sendmail(sender_email, receiver_email, msg.as_string())
        server.quit()
        st.info(f"已发送警报邮件至管理员邮箱： {receiver_email}！")
    except Exception as e:
        print(f"邮件发送失败: {e}")
import os

import os
import pandas as pd
from datetime import datetime

def save_plan_to_csv(risk_data, ke, reply=None, next_evaluation_time=None, growth_rate=None):
    # 获取当前时间（作为预案生成时间）
    plan_generated_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    # 获取舆情阶段
    phase = risk_data['phase']
    
    # 根据风险等级和生成的回复设置预案库建议
    current_risk_level = risk_data['risk_level']
    if current_risk_level == "低风险":
        plan_suggestion = f"低风险：请继续监控舆情，系统建议下一次评估时间: {next_evaluation_time}"
    elif current_risk_level == "中风险":
        # if growth_rate and growth_rate > 0.1:  # 判断增长速率
            plan_suggestion = f"策略建议：{reply}\n舆情增长速度较快，建议采取紧急应对措施，当前负面情绪增长速率：{growth_rate},\n"
        # else:
        #     plan_suggestion = "舆情增长速度较慢，请密切关注并及时跟进。"
    else:  # 高风险
        plan_suggestion = reply if reply else "高风险：请及时发布应对策略。"
    
    # 准备保存的数据字典
    plan_data = {
        "预案生成时间": plan_generated_time,
        "舆情安全等级": current_risk_level,
        "预案库建议": plan_suggestion,
         "舆情阶段": phase,
        "舆情情感关键词": ke
    }
    
    # 将数据转换为 DataFrame
    plan_df = pd.DataFrame([plan_data])

    # 文件路径
    file_path = 'data/plan_library.csv'

    # 确保目标文件夹存在
    if not os.path.exists('data'):
        os.makedirs('data')

    # 判断文件是否存在，如果文件不存在，写入标题行
    if not os.path.exists(file_path):
        plan_df.to_csv(file_path, mode='w', header=True, index=False)
    else:
        plan_df.to_csv(file_path, mode='a', header=False, index=False)
    
    st.success("预案库已成功更新！")

# Streamlit UI
# Streamlit UI
def main():
    st.title("📢 社会新闻舆情情感分析预案")

    # --- 基础信息 ---
    risk_data = read_risk_data()
    current_risk_level = risk_data['risk_level']
    current_time = datetime.now()
    time_plus_8h = current_time + timedelta(hours=8)
    all_posts_negative_scores, keywords = get_all_negative_sentiment_posts()
    with st.sidebar:

        st.header(" 舆情状态")
        st.info(f"🛡 当前舆情风险等级: **{current_risk_level}**")
        st.info(f"🌟 当前情绪关键词: **{keywords}**")

    # --- Tabs模块 ---
    tab_monitor, tab_response = st.tabs(["📊 风险监控", "📝 应对措施生成"])

    # === 📊 Tab1：风险监控界面 ===
    with tab_monitor:
        with st.container():
           # st.subheader("📡 舆情风险监控")
            
            if current_risk_level == "低风险":
                st.success("✅ 当前属于低风险阶段")
                #next_evaluation_time = get_next_evaluation_time(current_time)
                time_plus_8h.strftime("%Y-%m-%d %H:%M")
                next_evaluation_time = time_plus_8h.strftime("%Y-%m-%d %H:%M")
                st.info(f"建议下一次评估时间：{next_evaluation_time}")

                if st.button("📥 更新预案库（低风险）"):
                    save_plan_to_csv(risk_data, keywords, reply=None, next_evaluation_time=next_evaluation_time)
                    st.success("✅ 已保存当前预案。")

            elif current_risk_level == "中风险":
                st.warning("⚠️ 当前属于中风险阶段")

                risk_status, growth_score = check_growth_rate(risk_data)

                if risk_status == "高风险":
                    st.error(f"🚨 舆情增长速度过快！当前增长速率：{growth_score:.2f}，可能升级为高风险。")
                else:
                    st.info("📈 增长速率正常，需继续密切监控。")

                if st.button("📥 更新预案库（中风险）"):
                    save_plan_to_csv(risk_data, keywords, reply=None, next_evaluation_time=None)
                    st.success("✅ 已保存当前预案。")

            elif current_risk_level == "高风险":
                st.warning("⚠️ 当前属于高   风险阶段")
                st.error("❗ 当前为高风险阶段，舆情已失控，请前往措施页面立即处理！")


    # === 📝 Tab2：生成应对措施界面 ===
 
    from st_aggrid import AgGrid, GridOptionsBuilder
    with tab_response:
      
        with st.container():
            with st.expander("🛡 舆情应对措施生成", expanded=True):

                # 🎯 显示负面情绪得分表
                statistics = get_negative_sentiment_statistics()
                st.caption("🎯 当前负面情绪得分表")
                statistics_renamed = statistics.rename(columns={
    "weibo_id": "微博编号",
    "event_text": "帖子内容",
    "negative_sentiment_percentage": "负面情绪占比"
})
                gb_stat = GridOptionsBuilder.from_dataframe(statistics_renamed)
                gb_stat.configure_default_column(wrapText=True, autoHeight=True)

                # 👉 样式配置（类似你提供的样式）
                gb_stat.configure_column("微博编号", header_name="🆔 微博编号", width=140,
                    cellStyle={"backgroundColor": "#f2f2f2", "fontSize": "13px", "padding": "6px"}
                )
                gb_stat.configure_column("帖子内容", header_name="💬 帖子内容", width=400,
                    cellStyle={"backgroundColor": "#e7f3f9", "fontSize": "13px", "padding": "6px"}
                )
                gb_stat.configure_column("负面情绪占比", header_name="📉 负面情绪占比", width=160,
                    cellStyle={"backgroundColor": "#ffe8cc", "fontSize": "13px", "padding": "6px"}
                )

                # 👉 默认列边框（细）
                gb_stat.configure_default_column(cellStyle={"border": "0.1px solid #d0d0d0"})

                # 👉 构建配置
                grid_options_stat = gb_stat.build()

                # 👉 渲染 AgGrid 表格
                AgGrid(
                    statistics_renamed,
                    gridOptions=grid_options_stat,
                    fit_columns_on_grid_load=True,
                    height=300,
                    allow_unsafe_jscode=True,
                    theme="material"  # 可选：streamlit / balham / alpine
                )

               
                # 全选按钮放在右边
                col1, col2 = st.columns([4, 1])

                with col1:
                    all_posts = statistics['event_text'].tolist()
                    if 'selected_posts' not in st.session_state:
                        st.session_state.selected_posts = []

                    # ✅ 使用 session_state.selected_posts 作为默认值
                    selected_posts = st.multiselect(
                        "选择需要应对的帖子（可多选）：", 
                        all_posts, 
                        default=st.session_state.selected_posts
                    )

                    # ✅ 更新 session state（同步最新选择）
                    st.session_state.selected_posts = selected_posts

                with col2:
                    st.markdown("<br>", unsafe_allow_html=True)
                    if st.button("✅ 全选帖子"):
                        st.session_state.selected_posts = all_posts
                        st.rerun()


                # 仅当有选中时才显示 prompt 和生成逻辑
                if st.session_state.selected_posts:
                    # 合并所有选中的帖子内容
                    combined_posts = "\n\n---\n\n".join(selected_posts)

                    # 生成默认 Prompt
                    default_prompt = f"""作为微博官方人员，请根据下列多条帖子内容，制定不少于4点的处理策略建议：
    情绪关键词：{keywords}
    帖子内容：
    {combined_posts}
    预期效果：防止舆情扩散，控制负面影响。
    内容字数：不限"""

                    # Prompt 区域
                    prompt = st.text_area("📝 编辑生成指令（Prompt）", value=default_prompt, height=250)

                    # 生成策略
                    if st.button("🚀 生成官方应对策略"):
                        reply = generate_official_reply(combined_posts, prompt)
                        st.success("✅ 策略生成成功！")
                        st.info(f"📄 策略内容：\n\n{reply}")

                        # --- 发邮件（中/高风险） ---
                        if current_risk_level == "中风险":
                            send_warning_email1(growth_score, combined_posts, reply)
                        elif current_risk_level == "高风险":
                            send_warning_email(combined_posts, reply)

                        # --- 保存应对预案 ---
                        if current_risk_level == "高风险":
                            save_plan_to_csv(
                                risk_data,
                                keywords,
                                reply=reply,
                                next_evaluation_time=None,
                                growth_rate=None
                            )
                            st.success("✅ 已自动保存处理预案（高风险）")
                        else:
                            st.warning("⚠️ 请点击下方按钮，确认保存处理预案")
                            reply = st.session_state.get("generated_reply", reply)
                            growth_score_value = st.session_state.get("growth_score", None)
                            time_plus_8h.strftime("%Y-%m-%d %H:%M")
                            next_evaluation_time = time_plus_8h.strftime("%Y-%m-%d %H:%M")
                            
                            # st.button("📥 手动保存处理预案")
                            save_plan_to_csv(
                                  risk_data,
                                  keywords,
                                  reply=reply,
                                  next_evaluation_time=next_evaluation_time,
                                  growth_rate=growth_score_value if current_risk_level == "中风险" else None
                                )
                            st.success("✅ 已保存处理预案。")
                                
                else:
                    st.info("📌 请先选择至少一条帖子以生成策略")




# --- 主程序运行 ---
if __name__ == "__main__":
    main()


    