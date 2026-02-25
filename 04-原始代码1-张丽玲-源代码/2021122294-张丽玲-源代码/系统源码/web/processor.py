import streamlit as st
import pandas as pd
import os
import jieba
import re
import warnings
import datetime
warnings.filterwarnings("ignore", category=UserWarning)
from streamlit_modal import Modal
from st_aggrid import AgGrid, GridOptionsBuilder
modal = Modal(key="stopwords_modal", title="📖 停用词列表", padding=20)

# --------------------- 工具函数 ---------------------
def clean_text(text):
    if pd.isna(text) or not isinstance(text, str):
        return ''
    text = re.sub(r'<[^>]+>', '', text)
    text = re.sub(r'\[(.*?)\]', r'\1', text)
    text = re.sub(r'[^\u4e00-\u9fa5a-zA-Z0-9]', ' ', text)
    return ' '.join(text.split())

def load_stopwords(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return set(line.strip() for line in f)
    except FileNotFoundError:
        return {'的', '了', '在', '是', '我', '有', '和', '就', '不', '人', '都', '一', '一个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这'}

def tokenize_and_remove_stopwords(text, stopwords):
    return ' '.join([word for word in jieba.cut(text) if word not in stopwords and len(word.strip()) > 0])

from datetime import datetime

def preprocess_comments(file_path, stopwords_file):
    df = pd.read_csv(file_path, encoding='utf-8-sig')

    if 'cleaned_comment' not in df.columns:
        df['cleaned_comment'] = None
    if 'tokenized_comment' not in df.columns:
        df['tokenized_comment'] = None

    # --- 1. 评论清洗与分词 ---
    unprocessed_mask = (
        df['main_comment'].notnull() & (df['main_comment'].astype(str).str.strip() != '') &
        (
            df['cleaned_comment'].isnull() | (df['cleaned_comment'].astype(str).str.strip() == '') |
            df['tokenized_comment'].isnull() | (df['tokenized_comment'].astype(str).str.strip() == '')
        )
    )
    unprocessed_df = df[unprocessed_mask].copy()

    if not unprocessed_df.empty:
        stopwords = load_stopwords(stopwords_file)
        unprocessed_df['cleaned_comment'] = unprocessed_df['main_comment'].apply(clean_text)
        unprocessed_df['tokenized_comment'] = unprocessed_df['cleaned_comment'].apply(
            lambda x: tokenize_and_remove_stopwords(x, stopwords)
        )

        valid_mask = (
            unprocessed_df['cleaned_comment'].astype(str).str.strip() != ''
        ) & (
            unprocessed_df['tokenized_comment'].astype(str).str.strip() != ''
        )
        final_df = unprocessed_df[valid_mask]

        if not final_df.empty:
            df.loc[final_df.index, 'cleaned_comment'] = final_df['cleaned_comment']
            df.loc[final_df.index, 'tokenized_comment'] = final_df['tokenized_comment']
            st.success(f"✅ 处理完成 {len(final_df)} 条新数据")

    # --- 2. 新增提取 time 字段 ---
    if 'time_location' in df.columns:
        def try_extract_time(val):
            if isinstance(val, str) and val.strip() != "":
                try:
                    dt_part = val[:30]
                    dt = datetime.strptime(dt_part, "%a %b %d %H:%M:%S %z %Y")
                    return dt.strftime("%Y-%m-%d")
                except Exception:
                    return None
            return None
        
        df['time'] = df['time_location'].apply(try_extract_time)

        extracted_count = df['time'].notnull().sum()
        st.caption(f"✅ 成功提取时间的记录数：{extracted_count} / {len(df)}")

        # ❗ 注意，不再删除 time 为空的数据，只是生成一个新列

    else:
        st.warning("⚠️ 当前数据没有 time_location 字段，无法提取时间")

    # --- 3. 统一过滤无效tokenized_comment
    df = df[
        df['tokenized_comment'].notnull() &
        (df['tokenized_comment'].astype(str).str.strip() != '')
    ].copy()

    # --- 4. 保存
    df.to_csv(file_path, encoding='utf-8-sig', index=False)
    return df


if 'current' not in st.session_state:
    st.session_state.current = 1

# --------------------- 主程序 ---------------------
def main():


    st.markdown('<h1 class="main-title">📊已爬取数据展示与预处理</h1>', unsafe_allow_html=True)

    file_path = "data/weibo_comments.csv"
    stopwords_file = "stop_words.txt"

    if not os.path.exists(file_path):
        st.error("❗ 尚未爬取任何数据，请先运行 crawler.py 进行爬取")
        return

    

    with st.container():
        # --- 执行预处理，并保存干净数据 ---
        preprocess_comments(file_path, stopwords_file)

        # 🔥 重新加载已保存的干净版 CSV
        df = pd.read_csv(file_path, encoding='utf-8-sig')
        df = df[::-1].reset_index(drop=True)
        with st.expander("👀 当前评论数据浏览", expanded=True):
            #params = st.query_params
           
            if not df.empty:
                items_per_page = 100

                with st.form(key="filter_form"):
                    col_kw, col_pg, col_search, col_reset, _ = st.columns([2, 1, 1.5, 1.5, 3])
                    keyword_init = st.query_params.get("keyword", "")

                    with col_kw:
                        keyword = st.text_input(
                        "关键词搜索",
                        value=keyword_init,
                        placeholder="请输入关键词",
                        label_visibility="collapsed"
                    )

                    # 关键词过滤（提前完成）
                    filtered_df = df.copy()
                    if keyword.strip():
                        filtered_df = df[df['tokenized_comment'].str.contains(keyword.strip(), na=False)]

                    total_rows = len(filtered_df)
                    # ✅ 避免 total_pages=0，强制最小为 1
                    total_pages = max((total_rows + items_per_page - 1) // items_per_page, 1)

                    with col_pg:
                        page = st.number_input(
                            "页码", min_value=1, max_value=total_pages, value=1, step=1, format="%d", label_visibility="collapsed"
                        )

                    with col_search:
                        search_btn = st.form_submit_button("🔍 查询")

                    with col_reset:
                        reset_btn = st.form_submit_button("🔄 重置")
                if search_btn:
                    st.query_params.update({"keyword": keyword})
                    st.rerun()
                
                if reset_btn:
                    st.query_params.update({"keyword": ""}) 
                    st.rerun()
               
                if filtered_df.empty:
                    st.warning("⚠️ 没有匹配到任何评论数据，请尝试其他关键词。")
                    return

                # ========== 分页 ==========
                start_idx = (page - 1) * items_per_page
                end_idx = min(start_idx + items_per_page, total_rows)

                st.markdown(f"📄 当前显示第 **{start_idx + 1} - {end_idx}** 条，共 **{total_rows}** 条匹配评论")

                # ========== 表格展示 ==========
                
                # 展示数据
                display_df = filtered_df.iloc[start_idx:end_idx][[
                    'time', 'main_comment', 'cleaned_comment', 'tokenized_comment'
                ]]

                # 构建样式配置器
                gb = GridOptionsBuilder.from_dataframe(display_df)
                gb.configure_default_column(wrapText=True, autoHeight=True)

                # 配置列样式（像 Bootstrap 表格）
                gb.configure_column("time", header_name="🕒 时间", cellStyle={"backgroundColor": "#f8f9fa","fontSize": "14px", })
                gb.configure_column("main_comment", header_name="💬 原始评论", width=300, cellStyle={"backgroundColor": "#e9ecef","fontSize": "10.5px","padding":  "5px"})
                gb.configure_column("cleaned_comment", header_name="🧹 清洗后评论", width=250, cellStyle={"backgroundColor": "#f1f1fa","fontSize": "13px","padding":  "8px"})
                gb.configure_column("tokenized_comment", header_name="🪪 分词结果", width=300, cellStyle={"backgroundColor": "#fdfdfe","fontSize": "13px","padding":  "8px"})

                # 构建配置
                grid_options = gb.build()
                gb.configure_default_column(cellStyle={"border": "0.1px solid #d0d0d0"})
               
                AgGrid(
                    display_df,
                    gridOptions=grid_options,
                    fit_columns_on_grid_load=True,
                    height=350,
                    allow_unsafe_jscode=True,
                    theme="material"   # 也可以用 streamlit / material / balham
                )
            else:
                st.warning("⚠️ 当前无有效评论数据，请先完成数据爬取和处理")




        with st.expander("📖 查看停用词列表", expanded=True):
            open_modal = st.button("🔍 点击查看停用词")
            if open_modal:
                modal.open()
        if modal.is_open():
            with modal.container():
                if os.path.exists(stopwords_file):
                    stopwords = sorted(load_stopwords(stopwords_file))
                    st.success(f"✅ 当前停用词数量：{len(stopwords)}")
                    st.text('\n'.join(stopwords))
                else:
                    st.error("❌ 未找到 stop_words.txt 文件")

if __name__ == "__main__":
    main()
