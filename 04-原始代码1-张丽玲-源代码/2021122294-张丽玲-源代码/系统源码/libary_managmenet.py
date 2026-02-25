import streamlit as st
import pandas as pd
import os
from st_aggrid import AgGrid, GridOptionsBuilder, GridUpdateMode
from streamlit_modal import Modal


def load_plan_data():
    file_path = 'data/plan_library.csv'
    if os.path.exists(file_path):
        return pd.read_csv(file_path)
    else:
        st.error("预案库文件未找到！请确保文件存在或上传新文件。")
        return pd.DataFrame()

def save_plan_data(updated_data):
    file_path = 'data/plan_library.csv'
    updated_data.to_csv(file_path, mode='w', header=True, index=False)
    st.success("✅ 预案库数据已成功更新！")


def convert_df_to_csv(df):
    return df.to_csv(index=False).encode('utf-8')
def main():
    st.markdown("# 📚 预案库")

    with st.expander("  ", expanded=True):
        plan_data = load_plan_data()
        if plan_data.empty:
            return

        # === 初始化搜索状态 ===
        if "search_term" not in st.session_state:
            st.session_state["search_term"] = ""

        col1, col2, col3 = st.columns([2, 0.5, 0.8])
        with col1:
            search_term = st.text_input(
                label="搜索预案库（支持模糊搜索）",
                value=st.session_state["search_term"],
                key="search_input"
            )
        with col2:
            st.markdown("<br>", unsafe_allow_html=True)  # 用来垂直对齐按钮
            if st.button("🔍搜索"):
                st.session_state["search_term"] = search_term
        with col3:
            st.markdown("<br>", unsafe_allow_html=True)  # 用来垂直对齐按钮
            if st.button("🧹 清除搜索"):
                st.session_state["search_term"] = ""
                st.rerun()

        # === 根据关键词过滤数据 ===
        term = st.session_state.get("search_term", "")
        if term:
            filtered_data = plan_data[plan_data.apply(
                lambda row: term in row.astype(str).values, axis=1
            )]
        else:
            filtered_data = plan_data.copy().sort_index(ascending=False)
            # filtered_data = filtered_data.sort_index(ascending=False)

        # ========== AG-Grid 表格 ========== #
        st.subheader("📊 预案表格浏览")
        gb = GridOptionsBuilder.from_dataframe(filtered_data)
        gb.configure_pagination(paginationAutoPageSize=True)
        gb.configure_side_bar()
        gb.configure_selection('single', use_checkbox=True)
        gb.configure_column("预案生成时间", width=220, cellStyle={"backgroundColor": "#f2f2f2", "fontSize": "13px"})
        gb.configure_column("舆情安全等级", width=100, cellStyle={"backgroundColor": "#ffe8cc", "fontSize": "13px"})
        gb.configure_column("舆情阶段", width=100,cellStyle={"backgroundColor": "#ffee8c    ", "fontSize": "13px"})
        gb.configure_column("舆情情感关键词", width=70,cellStyle={"backgroundColor": "#eae1dc", "fontSize": "13px"})
        gb.configure_column("预案库建议", wrapText=False, autoHeight=True, width=180)
        grid_options = gb.build()

        grid_response = AgGrid(
            filtered_data,
            gridOptions=grid_options,
            height=400,
            width='100%',
            data_return_mode='AS_INPUT',
            update_mode=GridUpdateMode.SELECTION_CHANGED,
            fit_columns_on_grid_load=True,
            allow_unsafe_jscode=True,
            theme='material'
        )

        selected = grid_response.get('selected_rows')
        if selected is not None and len(selected) > 0:
            row = pd.DataFrame(selected).iloc[0]

            col_view, col_delete = st.columns([2, 1])
            with col_view:
                if st.button("🔍 查看 / 编辑选中预案"):
                    st.session_state["open_modal"] = True

            with col_delete:
                if st.button("🗑 删除选中预案"):
                    idx = plan_data[
                        (plan_data["预案生成时间"] == row["预案生成时间"]) &
                        (plan_data["舆情安全等级"] == row["舆情安全等级"]) &
                        (plan_data["舆情阶段"] == row["舆情阶段"]) &
                        (plan_data["舆情情感关键词"] == row["舆情情感关键词"]) &
                        (plan_data["预案库建议"] == row["预案库建议"])
                    ].index

                    if len(idx) > 0:
                        plan_data = plan_data.drop(index=idx[0]).reset_index(drop=True)
                        save_plan_data(plan_data)
                        st.rerun()
                    else:
                        st.error("❌ 找不到要删除的预案，可能数据已被修改或不唯一。")

        modal = Modal(
            key="edit_modal",
            title="✏️ 编辑预案信息",
            padding=20,
            max_width=550
        )

    # === 样式优化 ===
    st.markdown("""
        <style>
        .block-container {
            margin-left: 0 !important;
            padding-left: 2rem !important;
            padding-right: 2rem !important;
            padding-top: 0.5rem !important;
        }
        header {
            margin-top: -20px;
        }
        .block-container h1, .block-container h2, .block-container h3 {
            text-align: left !important;
        }
        div.stButton > button {
            margin: 0 !important;
        }
        </style>
    """, unsafe_allow_html=True)

    # === 弹窗编辑 ===
    if st.session_state.get("open_modal", False):
        with modal.container():
            st.markdown("### 📋 请修改以下预案信息")

            with st.form("edit_form"):
                col1, col2 = st.columns(2)
                with col1:
                    t = st.text_input("📅 生成时间", value=row['预案生成时间'])
                    p = st.selectbox("📈 所处阶段", ["萌芽期", "持续期", "爆发期", "消退期"],
                                     index=["萌芽期", "持续期", "爆发期", "消退期"].index(row['舆情阶段']))
                with col2:
                    l = st.selectbox("⚠️ 风险等级", ["低风险", "中风险", "高风险"],
                                     index=["低风险", "中风险", "高风险"].index(row['舆情安全等级']))
                    k = st.text_input("🔑 情感关键词", value=row['舆情情感关键词'])

                s = st.text_area("💡 预案建议", value=row['预案库建议'], height=200)

                col_save, col_close, _ = st.columns([1.5, 1.5, 2])
                with col_save:
                    submitted = st.form_submit_button("✅ 保存修改")
                with col_close:
                    closed = st.form_submit_button("❌ 关闭窗口")

                if submitted:
                    idx = plan_data[
                        (plan_data['预案生成时间'] == row['预案生成时间']) &
                        (plan_data['舆情安全等级'] == row['舆情安全等级'])
                    ].index

                    if len(idx) > 0:
                        i = idx[0]
                        plan_data.at[i, "预案生成时间"] = t
                        plan_data.at[i, "舆情阶段"] = p
                        plan_data.at[i, "舆情安全等级"] = l
                        plan_data.at[i, "舆情情感关键词"] = k
                        plan_data.at[i, "预案库建议"] = s

                        save_plan_data(plan_data)
                        st.session_state["open_modal"] = False
                        st.rerun()

                if closed:
                    st.session_state["open_modal"] = False
                    st.rerun()

    # === 底部导出功能 ===

    col1, col2 = st.columns([1, 2])
    with col1:
        if st.button("📥 保存全部数据"):
            save_plan_data(filtered_data)
    with col2:
        csv = convert_df_to_csv(filtered_data)
        st.download_button("⬇️ 下载 CSV 文件", data=csv, file_name="plan_library.csv", mime="text/csv")


if __name__ == "__main__":
    main()