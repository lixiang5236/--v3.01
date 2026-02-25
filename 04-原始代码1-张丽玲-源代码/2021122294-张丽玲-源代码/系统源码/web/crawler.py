import streamlit as st
import requests
import re
import pandas as pd
import os
from datetime import datetime

# 自定义 CSS
st.markdown("""
    <style>
    .main-title { color: #2E86C1; font-size: 36px; font-weight: bold; }
    .info-box { background-color: #F0F8FF; padding: 10px; border-radius: 5px; }
    .button { background-color: #2E86C1; color: white; }
    .stDateInput > div { flex-direction: row; }
    </style>
""", unsafe_allow_html=True)

# 清理 HTML 标签的函数
def clean_html(text):
    cleaned_text = re.sub(r'<[^>]+>', '', text)
    return cleaned_text

def is_date_in_range(post_date, start_date, end_date):
    if start_date and post_date < start_date:
        return False
    if end_date and post_date > end_date:
        return False
    return True

# 解析微博日期格式
def parse_weibo_date(date_str):
    try:
        # 微博日期格式如 "Thu Mar 27 19:40:00 +0800 2025"
        dt = datetime.strptime(date_str, "%a %b %d %H:%M:%S %z %Y")
        # 将带时区的时间转换为不带时区的本地时间
        return dt.replace(tzinfo=None)
    except ValueError:
        # 尝试其他可能的格式
        try:
            return datetime.strptime(date_str, "%Y-%m-%d %H:%M:%S")
        except ValueError:
            print(f"无法解析日期: {date_str}")
            # 返回当前时间作为默认值
            return datetime.now()

def search_hot_events(keyword, headers, min_events=10, max_pages=15, start_date=None, end_date=None, crawled_ids=None):
    search_url = "https://m.weibo.cn/api/container/getIndex"
    weibo_events = []
    # 用于跟踪已经添加的微博ID
    added_weibo_ids = set()
    if crawled_ids is None:
        crawled_ids = set()
    else:
        crawled_ids = set(str(id) for id in crawled_ids)

    if start_date:
        start_date = datetime.strptime(start_date, "%Y-%m-%d")
    if end_date:
        end_date = datetime.strptime(end_date, "%Y-%m-%d")
        # 设置为当天的结束时间
        end_date = end_date.replace(hour=23, minute=59, second=59)
    
    # 尝试不同的搜索参数组合
    search_types = [
        {"type": "wb", "queryVal": keyword, "containerid": f"100103type=1&q={keyword}"},  # 默认搜索
        {"containerid": f"100103type=60&q={keyword}&t=0"},  # 热门内容
        {"containerid": f"100103type=61&q={keyword}&t=0"},  # 原创内容
   
    ]
    
    # 对每种搜索参数尝试搜索
    for search_type in search_types:
        if len(weibo_events) >= min_events:
            break
            
        page = 1
        consecutive_empty_pages = 0  # 连续空页计数
        
        while len(weibo_events) < min_events and page <= max_pages and consecutive_empty_pages < 2:
            params = search_type.copy()
            params["page"] = page
            
            try:
                response = requests.get(search_url, headers=headers, params=params)
                #st.write(f"搜索 '{keyword}' 第 {page} 页，参数类型: {search_type.get('containerid', '默认')}，状态码: {response.status_code}")
                
                if response.status_code != 200:
                    st.error("搜索失败，请检查网络或headers")
                    break

                data = response.json()
                if data.get("ok") != 1:
                    st.warning(f"搜索结果为空或请求失败，返回数据: {data}")
                    break

                # 获取卡片数据
                cards = []
                if "data" in data and "cards" in data["data"]:
                    cards = data["data"]["cards"]
                
                #st.write(f"第 {page} 页返回 {len(cards)} 个card")
                page_events = 0

                for card in cards:
                    # 处理转发的情况，同时获取原微博和转发微博
                    if "mblog" in card:
                        mblog = card["mblog"]
                        
                        # 检查是否是转发微博
                        if "retweeted_status" in mblog:
                            # 获取原微博信息
                            original = mblog["retweeted_status"]
                            weibo_id = original["id"]
                            
                            created_at = original["created_at"]
                            post_date = parse_weibo_date(created_at)
                            #if not is_date_in_range(post_date, start_date, end_date):
                              #  st.write(f"跳过范围外的帖子: weibo_id={weibo_id}, 时间={created_at}")
                                #continue
                           # if str(weibo_id) in crawled_ids:
                                #st.write(f"跳过已爬取的帖子: weibo_id={weibo_id}")
                                #continue
                            # 严格检查是否已经添加过该ID
                            if weibo_id in added_weibo_ids:
                                continue
                            
                            text = clean_html(original.get("text", "无内容"))
                            
                            # 获取原微博评论数等信息
                            comments_count = original.get("comments_count", 0)
                            reposts_count = original.get("reposts_count", 0)
                            attitudes_count = original.get("attitudes_count", 0)
                            
                            # 只添加有至少5条评论的微博
                            if comments_count >= 30:
                                weibo_events.append({
                                    "weibo_id": weibo_id,
                                    "created_at": created_at,
                                    "text": text,
                                    "comments_count": comments_count,
                                    "reposts_count": reposts_count,
                                    "attitudes_count": attitudes_count
                                })
                                # 记录已添加的ID
                                added_weibo_ids.add(weibo_id)
                                page_events += 1
                                st.write(f"找到有效转发原微博: weibo_id={weibo_id}, 时间={created_at}, 评论数={comments_count}")
                        
                        # 获取当前微博信息
                        weibo_id = mblog["id"]
                        
                        # 严格检查是否已经添加过该ID
                        if weibo_id in added_weibo_ids:
                            continue
                      
                        created_at = mblog["created_at"]
                        post_date = parse_weibo_date(created_at)
                       # if not is_date_in_range(post_date, start_date, end_date):
                           # st.write(f"跳过范围外的帖子: weibo_id={weibo_id}, 时间={created_at}")
                            #continue
                       # if str(weibo_id) in crawled_ids:
                           # st.write(f"跳过已爬取的帖子: weibo_id={weibo_id}")
                          #  continue
                        text = clean_html(mblog.get("text", "无内容"))
                        
                        # 获取评论数等信息
                        comments_count = mblog.get("comments_count", 0)
                        reposts_count = mblog.get("reposts_count", 0)
                        attitudes_count = mblog.get("attitudes_count", 0)
                        
                        # 只添加有至少5条评论的微博
                        if comments_count >= 40:
                            weibo_events.append({
                                "weibo_id": weibo_id,
                                "created_at": created_at,
                                "text": text,
                                "comments_count": comments_count,
                                "reposts_count": reposts_count,
                                "attitudes_count": attitudes_count
                            })
                            # 记录已添加的ID
                            added_weibo_ids.add(weibo_id)
                            page_events += 1
                           # st.write(f"找到有效帖子: weibo_id={weibo_id}, 时间={created_at}, 评论数={comments_count}")
                    
                    if len(weibo_events) >= min_events:
                        break

                #st.write(f"第 {page} 页找到 {page_events} 个有效帖子，总计 {len(weibo_events)} 个")

                if page_events == 0:
                    consecutive_empty_pages += 1
                    #st.write(f"第 {page} 页无有效帖子，连续空页数: {consecutive_empty_pages}")
                else:
                    consecutive_empty_pages = 0  # 重置计数器

                page += 1
                
            except Exception as e:
                st.error(f"搜索第 {page} 页出错: {e}")
                break
    
    # 根据评论数排序，获取热度最高的微博
    if weibo_events:
        #st.write(f"搜索结果排序前微博数: {len(weibo_events)}")
        # 验证一次是否有重复
        unique_ids = set(event["weibo_id"] for event in weibo_events)
        if len(unique_ids) != len(weibo_events):
            st.warning(f"发现重复微博! 微博数: {len(weibo_events)}, 唯一ID数: {len(unique_ids)}")
            # 移除重复项
            weibo_events_unique = []
            seen_ids = set()
            for event in weibo_events:
                if event["weibo_id"] not in seen_ids:
                    weibo_events_unique.append(event)
                    seen_ids.add(event["weibo_id"])
            weibo_events = weibo_events_unique
           # st.write(f"去重后微博数: {len(weibo_events)}")
        
        weibo_events.sort(key=lambda x: x.get("comments_count", 0), reverse=True)
    
    st.write(f"最终找到 {len(weibo_events)} 个唯一热门事件")
    return weibo_events[:min_events]

# 爬取评论，包括子评论，格式化子评论为简洁形式
def crawl_comments(weibo_id, headers, max_attempts=20):
    """
    抓取所有主评论（不含子评论），对“热门评论”和“普通评论”API分别
    进行完整的分页/max_id 翻页，直到取不到新评论为止。
    返回一个列表，格式：
    {
        "weibo_id": ...,
        "comment_id": ...,
        "username": ...,
        "main_comment": ...,
        "time_location": ...,
        "like_count": ...
    }
    """
    comments_data = []

    # —— 1. 热门评论 API 分页 —— #
    hot_url = "https://m.weibo.cn/comments/hotflow"
    hot_params = {"id": weibo_id, "mid": weibo_id, "max_id_type": "0"}
    attempts = 0
    max_id = None

    while attempts < max_attempts:
        # 如果已有 max_id，则继续用它翻页
        if max_id is not None:
            hot_params["max_id"] = max_id

        try:
            r = requests.get(hot_url, headers=headers, params=hot_params)
            if r.status_code != 200:
                attempts += 1
                continue

            data = r.json()
            if data.get("ok") != 1:
                break

            page_comments = data["data"].get("data", [])
            max_id = data["data"].get("max_id")  # 下一次请求用

            if not page_comments:
                break

            for c in page_comments:
                cid = c.get("id")
                if any(d["comment_id"] == cid for d in comments_data):
                    continue
                comments_data.append({
                    "weibo_id": weibo_id,
                    "comment_id": cid,
                    "username": c["user"]["screen_name"],
                    "main_comment": clean_html(c.get("text", "")),
                    "time_location": f'{c.get("created_at","")} 来自{c.get("source","")}',
                    "like_count": c.get("like_count", 0)
                })
            # 如果 max_id 为 0 或 None，说明热门评论翻页完了
            if not max_id:
                break

        except Exception:
            attempts += 1
            continue

    # —— 2. 普通评论 API 翻页 —— #
    timeline_url = "https://m.weibo.cn/api/comments/show"
    page = 1
    attempts = 0

    while attempts < max_attempts:
        params = {"id": weibo_id, "page": page}
        try:
            r = requests.get(timeline_url, headers=headers, params=params)
            if r.status_code != 200:
                attempts += 1
                continue

            data = r.json()
            if data.get("ok") != 1:
                break

            page_comments = data["data"].get("comments", [])
            if not page_comments:
                break

            for c in page_comments:
                cid = c.get("id")
                if any(d["comment_id"] == cid for d in comments_data):
                    continue
                comments_data.append({
                    "weibo_id": weibo_id,
                    "comment_id": cid,
                    "username": c["user"]["screen_name"],
                    "main_comment": clean_html(c.get("text", "")),
                    "time_location": f'{c.get("created_at","")} 来自{c.get("source","")}',
                    "like_count": c.get("like_count", 0)
                })

            page += 1  # 下一页
        except Exception:
            attempts += 1
            continue

    st.write(f"[{weibo_id}] 共抓取到 {len(comments_data)} 条主评论")
    return comments_data



def load_existing_data(file_path):
    if os.path.exists(file_path):
        try:
            df = pd.read_csv(file_path, encoding='utf-8-sig')
            st.write(f"已加载{len(df)}条现有数据从 {file_path}")
            return df
        except Exception as e:
            st.error(f"加载现有数据失败: {e}")
    return pd.DataFrame()

import streamlit as st
import os
import pandas as pd

def main():
    st.markdown('<h1 class="main-title">📚 热点事件评论爬虫</h1>', unsafe_allow_html=True)

    # --- 参数设置模块 ---
    with st.container():
        with st.expander("🛠️ 参数设置", expanded=True):
            keyword = st.text_input("请输入搜索关键词", value="315")
            
            col1, col2 = st.columns(2)
            with col1:
                start_date = st.date_input("开始日期", value=None)
            with col2:
                end_date = st.date_input("结束日期", value=None)

            default_headers = {
            "accept": "application/json, text/plain, */*",
            "accept-language": "zh-CN,zh;q=0.9,en-US;q=0.8,en;q=0.7",
            "mweibo-pwa": "1",
            "sec-ch-ua": '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "Windows",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-origin",
            "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36",
            "x-requested-with": "XMLHttpRequest",
            "x-xsrf-token": "6bb4e2",
            "Cookie": "_T_WM=67070891573; XSRF-TOKEN=d36831; WEIBOCN_FROM=1110006030; SCF=Ar6B50giJOOsvzXCkvu68rXCRw4rrRYSgLJS0sHO3b0aLI_d0M4L_CVKlm3smVtvozWivFdvCV78XfkgRJ5nQe4.; SUB=_2A25FCp2hDeRhGeBG61YQ-CjKzD-IHXVmaZ9prDV6PUJbktANLXL-kW1NQugweU8b-YteYhICJXsc13F9l-gc4Rh5; SUBP=0033WrSXqPxfM725Ws9jqgMF55529P9D9W5bS8UL2KH8WKAq5pdmL-DB5NHD95Qc1h5XeKncSoM0Ws4DqcjMi--NiK.Xi-2Ri--ciKnRi-zNSon7Sh2RSoqNe7tt; SSOLoginState=1745808881; ALF=1748400881; mweibo_short_token=bd674d3519; MLOGIN=1; M_WEIBOCN_PARAMS=oid%3D4760993681378060%26lfid%3D102803%26luicode%3D20000174"
        }
            
            user_cookie = st.text_input("请输入你的微博 Cookie（留空使用默认值）", value="")
            headers = default_headers.copy()
            if user_cookie:
                headers["Cookie"] = user_cookie
                st.success("✅ 使用用户输入的 Cookie")
            else:
                st.info("ℹ️ 使用默认 Cookie")

            incremental = st.checkbox("增量爬取（避免重复数据）", value=True)
            min_events = st.slider("要爬取的帖子数量", min_value=1, max_value=50, value=5)

    # --- 开始爬取按钮 ---
    folder_path = 'data'
    if not os.path.exists(folder_path):
        os.makedirs(folder_path)
    output_file = os.path.join(folder_path, "weibo_comments.csv")

  

    # --- 爬取数据模块 ---
   
    with st.expander("🚀 开始执行爬虫任务", expanded=True):
        if st.button("开始爬取", key="crawl_button"):
            if not keyword:
                st.error("❗ 请输入搜索关键词")
                return

            start_date_str = start_date.strftime("%Y-%m-%d") if start_date else None
            end_date_str = end_date.strftime("%Y-%m-%d") if end_date else None

            crawled_weibo_ids = set()
            crawled_comment_ids = set()
            existing_comments = pd.DataFrame()

            if incremental and os.path.exists(output_file):
                existing_comments = load_existing_data(output_file)
                if not existing_comments.empty:
                    if "weibo_id" in existing_comments.columns:
                        crawled_weibo_ids = set(existing_comments["weibo_id"].astype(str).unique())
                    if "comment_id" in existing_comments.columns:
                        crawled_comment_ids = set(existing_comments["comment_id"].astype(str).unique())
                    st.info(f"增量模式：已有 {len(crawled_weibo_ids)} 条微博事件")

            st.write(f"开始搜索关键词：**{keyword}**，时间范围：{start_date_str or '不限'} ~ {end_date_str or '不限'}")

            events = search_hot_events(keyword, headers, min_events=min_events, max_pages=15,
                                        start_date=start_date_str, end_date=end_date_str,
                                        crawled_ids=crawled_weibo_ids)

            if len(events) < min_events:
                st.warning(f"仅找到 {len(events)} 个事件，可能是搜索结果不足或headers失效")
                if not events:
                    st.error("没有找到任何事件，程序退出")
                    return

            all_comments = []
            progress_bar = st.progress(0)
            status_text = st.empty()

            for i, event in enumerate(events):
                weibo_id = event["weibo_id"]
                #status_text.text(f"处理中: {i+1}/{len(events)} - 微博ID: {weibo_id}")
                progress_bar.progress((i + 1) / len(events))

                comments = crawl_comments(weibo_id, headers)

                if incremental:
                    new_comments = [c for c in comments if str(c["comment_id"]) not in crawled_comment_ids]
                    skipped = len(comments) - len(new_comments)
                    #if skipped > 0:
                        #st.write(f"微博 {weibo_id}：跳过已抓取的 {skipped} 条评论，新增 {len(new_comments)} 条")
                    comments = new_comments

                for comment in comments:
                    comment["event_created_at"] = event["created_at"]
                    comment["event_text"] = event["text"]

                all_comments.extend(comments)

                if (i + 1) % 5 == 0 and all_comments:
                    temp_df = pd.DataFrame(all_comments)
                    temp_file = f"temp_comments_{keyword}_{i+1}.csv"
                    temp_df.to_csv(temp_file, encoding='utf-8-sig', index=False)
                    #st.info(f"保存中间结果到 {temp_file}")

            st.success(f"🎉 爬取完成，总共找到 {len(all_comments)} 条新评论")

            # --- 保存数据模块 ---
            with st.container():
                #st.subheader("📁 保存与下载")

                if all_comments:
                    new_df = pd.DataFrame(all_comments)

                    if incremental and not existing_comments.empty:
                        combined_df = pd.concat([existing_comments, new_df], ignore_index=True)
                        df = combined_df
                    else:
                        df = new_df

                    columns = [col for col in ["weibo_id", "event_created_at", "event_text", "username",
                                                "main_comment", "time_location", "like_count", "sub_comments"]
                                if col in df.columns]
                    df.to_csv(output_file, encoding='utf-8-sig', index=False, columns=columns)

                    #st.success(f"✅ 爬取数据已保存到 {output_file}")

                    with open(output_file, "rb") as file:
                        st.download_button(
                            label="📥 下载CSV文件",
                            data=file,
                            file_name="weibo_comments.csv",
                            mime="text/csv"
                        )

                    st.divider()
                    
                    
                    

                    

                    from datetime import datetime

                    if "time_location" in df.columns:
                        st.subheader("📅 评论数量（按评论日期）")

                        # 处理time_location字段，只取前面的标准时间部分
                        def clean_time_location(val):
                            if isinstance(val, str) and val.strip() != "":
                                try:
                                    # 只取前面前30个字符（"Sat Apr 26 12:11:20 +0800 2025" 是固定30位）
                                    dt_part = val[:30]
                                    dt = datetime.strptime(dt_part, "%a %b %d %H:%M:%S %z %Y")
                                    return dt.strftime("%Y-%m-%d")
                                except Exception as e:
                                    return None
                            return None

                        # 应用处理
                        df["time_location_clean"] = df["time_location"].apply(clean_time_location)

                        # 去除解析失败的空值
                        cleaned_df = df.dropna(subset=["time_location_clean"])

                        # 按清洗后的日期分组统计，按日期排序
                        grouped = cleaned_df.groupby("time_location_clean").size().sort_index()

                        # 绘制条形图
                        st.bar_chart(grouped)




                    

                else:
                    st.warning("⚠️ 未找到任何新评论，无法保存文件")

if __name__ == "__main__":
    main()

