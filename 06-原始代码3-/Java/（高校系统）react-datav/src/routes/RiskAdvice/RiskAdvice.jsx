// RiskAdvice.jsx

import React, { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import TopPage        from '../../components/topPage';
import SIRModelChart  from '../../components/rightPage/SIRModelChart';
import SIRMiniChart   from '../../components/rightPage/SIRMiniChart';
import SIRTrendChart  from '../../components/rightPage/SIRTrendChart';
import { message }    from 'antd';


/* ---------- 全局深空背景 ---------- */
const GlobalStyle = createGlobalStyle`
  body{
    background:#020b15 url("/assets/bg-stars.jpg") center/cover no-repeat fixed;
  }
`;

/* ---------- 基础布局 ---------- */
const Root    = styled.div`width:100%;height:100%;color:#fff;font-size:23px;`;
const Wrapper = styled.div`
  flex:1;display:flex;gap:24px;padding:40px;
  height:calc(100% - 80px);
`;
const Panel = styled.div`
  background:rgba(10,25,40,0.65);
  border:1px solid rgba(0,255,255,.25);
  border-radius:12px;
  box-shadow:0 0 20px rgba(0,255,255,.35);
  padding:28px;
  backdrop-filter:blur(6px);
`;
const LeftPanel  = styled(Panel)`width:50%;display:flex;flex-direction:column;gap:24px;`;
const RightPanel = styled(Panel)`width:50%;display:flex;flex-direction:column;font-size: 23px;`;
const Title      = styled.h2`font-size:24px;font-weight:bold;text-align:center;margin-bottom:12px;`;

const TopBlocks = styled.div`display:flex;justify-content:space-between;gap:24px;`;
const Block     = styled.div`flex:1;`;

/* 策略输出框 */
const StrategyBox = styled.textarea`
  width:100%;height:240px;resize:vertical;
  border:2px solid #29ff62;border-radius:6px;
  background:rgba(0,0,0,.85);color:#19ff31;
  padding:10px;line-height:1.5;font-size: 23px;
`;

/* 参数面板 */
const ParamItem = styled.div`
  display:flex;align-items:center;font-size:23px;width:260px;
  label{width:160px;color:#fff;margin-right:4px;white-space: nowrap;}
  input{
    flex:1;padding:2px 6px;background:#111;border:1px solid #444;
    border-radius:4px;color:#0ff;font-size:25px;
  }
`;

export default function RiskAdvice() {
  const [region, setRegion] = useState(''); // ✅ 所属地区
  /* ========= 状态 ========= */
  const [selected,setSelected] = useState([]);
  const [prompt,setPrompt]     = useState('');
  const [strategy,setStrategy] = useState('');

  const stageOpts = ['初发阶段','发展阶段','爆发阶段','平息阶段'];
  const levelOpts = ['低风险','中风险','高风险'];
  const heatOpts  = ['低热度','中热度','高热度'];
  const deptOpts  = ['宣传部','网信办','信访局'];

  const [stages,setStages]   = useState([]);
  const [levels,setLevels]   = useState([]);
  const [heats ,setHeats ]   = useState([]);
  const [depts ,setDepts ]   = useState([]);
  const [otherDept,setOtherDept] = useState('');

  const [params,setParams] = useState({
    N:'100000',S0_ratio:'0.99',I0_ratio:'0.01',R0_ratio:'0.0',
    beta_0:'0.5',gamma:'0.1',intervene_time:'10',alpha:'0.6',
    t_max:'60',steps:'600'
  });
  const [miniData,setMiniData] = useState([]);
  const [showMain,setShowMain] = useState(false);

  const posts = [
    {id:'001',content:'315晚会后自媒体的情绪很激烈'},
    {id:'002',content:'315曝光食品安全问题'},
    {id:'003',content:'长沙代孕'},
    {id:'004',content:'姜萍事件'}
  ];
  const togglePost=id=>setSelected(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);

  const runManualLLM = async () => {
    if (!prompt.trim()) {
      message.error('请输入策略提示内容');
      return;
    }

    setStrategy('');  // 清空旧内容

    try {
      const res = await fetch('http://localhost:5050/api/strategy-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          posts: [],             // ✅ 不传任何选中帖子
          prompt: prompt,        // ✅ 只用用户手输内容
          departments: []        // ✅ 不带条件参数
        })
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        setStrategy(prev => prev + chunk);  // ✅ 展示流式输出
      }

    } catch (e) {
      console.error(e);
      message.error('请求失败');
    }
  };


  const runLLM = async () => {
    if (!selected.length) {
      message.error('请至少选择一条贴子');
      return;
    }

    const sel = posts.filter(p => selected.includes(p.id)).map(p => p.content);

    try {
      const res = await fetch('http://localhost:5050/api/strategy-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          posts: sel,
          prompt: prompt,
          departments: [...depts, otherDept].filter(x => x),  // ✅ 添加部门信息
          region: region                                       // ✅ 添加地区信息
        })
      });

      // 以下是流式读取响应并更新 UI 的逻辑
      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      setStrategy('');  // 清空策略

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        setStrategy(prev => prev + chunk); // 👈 实时追加策略内容
      }

    } catch (e) {
      console.error(e);
      message.error('请求失败');
    }
  };




  const runSIRLocal = ()=>{
    const parsed = Object.fromEntries(Object.entries(params).map(([k,v])=>[k,parseFloat(v)]));
    const {N,S0_ratio,I0_ratio,R0_ratio,beta_0,gamma,intervene_time,alpha,t_max,steps} = parsed;
    const dt = t_max / steps;
    let S=N*S0_ratio, I=N*I0_ratio, R=N*R0_ratio;
    const arr=[];
    for(let i=0;i<=steps;i++){
      const t = +(i*dt).toFixed(1);
      arr.push({ t, S, I, R, Sus:S, Inf:I, Rec:R });
      const beta = t<intervene_time ? beta_0 : beta_0*(1-alpha);
      const dS = -beta*S*I/N, dI = beta*S*I/N - gamma*I, dR = gamma*I;
      S += dS*dt; I += dI*dt; R += dR*dt;
    }
    setMiniData(arr);
    setShowMain(false);
    setTimeout(()=>setShowMain(true),0);
  };

  return (
    <div>
      <GlobalStyle/>
      <Root>
        <TopPage/>
        <Wrapper>

          {/* -------- 左 -------- */}
          <LeftPanel>
            <Title><span role="img" aria-label="公告">📢</span> 社会新闻与舆情情感分析预案</Title>

            <TopBlocks>
              <Block>
                <label>
                  <input type="checkbox"
                         checked={selected.length===posts.length}
                         onChange={e=>setSelected(e.target.checked?posts.map(p=>p.id):[])} /> 全选贴子
                </label><br/>
                {posts.map(p=>(<label key={p.id} style={{display:'block'}}>
                  <input type="checkbox"
                         checked={selected.includes(p.id)}
                         onChange={()=>togglePost(p.id)} /> {p.content}
                </label>))}

                <div style={{marginTop:12,fontSize:16,color:'#0ff'}}>
                  (示例：发布回应 / 回应逻辑 / 声量渠道…)
                </div>
                <textarea rows={4} value={prompt}
                          onChange={e=>setPrompt(e.target.value)}
                          style={{width:'100%',marginTop:6,borderRadius:6,padding:6}} />

                <button style={{padding:'4px 12px'}} onClick={runManualLLM}>
                  🧩 人工干预策略
                </button>
                <button style={{marginTop:12,padding:'4px 12px'}} onClick={runLLM}>
                  ⚡ 直接生成策略
                </button>
              </Block>

              <Block>
                <h4 style={{margin:'0 0 6px',color:'#0ff'}}>📋 条件判断</h4>
                <div style={{lineHeight:1.8}}>
                  <b>🚨舆情阶段：</b>
                  {stageOpts.map(o=>(
                    <label key={o} style={{marginRight:6}}>
                      <input type="checkbox"
                             checked={stages.includes(o)}
                             onChange={()=>setStages(s=>s.includes(o)?s.filter(x=>x!==o):[...s,o])}/> {o}
                    </label>
                  ))}<br/>

                  <b><span role="img" aria-label="盾牌">🛡️</span>风险等级：</b>
                  {levelOpts.map(o=>(
                    <label key={o} style={{marginRight:6}}>
                      <input type="checkbox"
                             checked={levels.includes(o)}
                             onChange={()=>setLevels(s=>s.includes(o)?s.filter(x=>x!==o):[...s,o])}/> {o}
                    </label>
                  ))}<br/>

                  <b>🔥 热度等级：</b>
                  {heatOpts.map(o=>(
                    <label key={o} style={{marginRight:6}}>
                      <input type="checkbox"
                             checked={heats.includes(o)}
                             onChange={()=>setHeats(s=>s.includes(o)?s.filter(x=>x!==o):[...s,o])}/> {o}
                    </label>
                  ))}<br/>
                  {/* 🆕 所属地区输入框 */}
                  <div style={{marginTop:10}}>
                    <label style={{color:'#0ff', marginRight:6}}>📍 所属地区：</label>
                    <input type="text"
                           value={region}
                           onChange={e => setRegion(e.target.value)}
                           placeholder="例如：北京市、深圳市"
                           style={{
                             padding:'4px 8px',
                             width:'180px',
                             background:'#111',
                             border:'1px solid #444',
                             borderRadius:'4px',
                             color:'#0ff'
                           }}/>
                  </div>

                  {/* ✅ 新增：责任部门 */}
                  <b><span role="img" aria-label="建筑">🏛️</span> 政务部门：</b>
                  <div style={{margin:'6px 0'}}>
                    {deptOpts.map(dep => (
                      <label key={dep} style={{marginRight:12}}>
                        <input type="checkbox"
                               checked={depts.includes(dep)}
                               onChange={() =>
                                 setDepts(s => s.includes(dep) ? s.filter(x=>x!==dep) : [...s, dep])
                               } /> {dep}
                      </label>
                    ))}
                  </div>

                  {/* 🆕 换行显示“其它”输入框 */}
                  <div style={{marginTop:6}}>
                    <label>
                      <input type="checkbox" checked={!!otherDept}
                             onChange={e=>setOtherDept(e.target.checked ? '' : '')}/> 其它：
                    </label>
                    <input type="text" value={otherDept}
                           onChange={e=>setOtherDept(e.target.value)}
                           placeholder="请输入部门"
                           style={{
                             marginLeft:6,padding:'2px 6px',
                             width:'160px',background:'#111',
                             border:'1px solid #444',borderRadius:'4px',
                             color:'#0ff'
                           }}/>
                  </div>

                </div>


              </Block>
            </TopBlocks>

            {/* 策略输出框 */}
            {strategy && (
              <div>
                <h3 style={{color:'#19f',margin:'12px 0 6px'}}>📄 策略内容</h3>
                <StrategyBox readOnly value={strategy}/>
              </div>
            )}
          </LeftPanel>

          {/* -------- 右 -------- */}
          <RightPanel>
            <Title><span role="img" aria-label="图表增长">📈</span> 模拟分析</Title>
            <div style={{display:'flex',gap:24}}>
              <div>
                {[
                  ['N','总人群数'],
                  ['S0_ratio','初始易感'],
                  ['I0_ratio','初始感染'],
                  ['R0_ratio','初始恢复'],
                  ['beta_0','传播率'],
                  ['gamma','恢复率'],
                  ['intervene_time','干预开始 '],
                  ['alpha','干预强度'],
                  ['t_max','时间跨度'],
                  ['steps','步数']
                ].map(([k,l])=>(
                  <ParamItem key={k}>
                    <label>{l}</label>
                    <input type="text" value={params[k]}
                           onChange={e=>setParams({...params,[k]:e.target.value})}/>
                  </ParamItem>
                ))}
              </div>
              {miniData.length>0 && (
                <div style={{flex:1}}>
                  <h4 style={{color:'#0ff',textAlign:'center',margin:'0 0 8px'}}>感染者迷你曲线</h4>
                  <SIRMiniChart data={miniData}/>
                </div>
              )}
            </div>

            {miniData.length>0 && (
              <div style={{margin:'18px 0'}}>
                <h4 style={{color:'#0ff',textAlign:'center',marginBottom:8}}>🦠 易感者曲线</h4>
                <SIRTrendChart data={miniData}/>
              </div>
            )}

            <button style={{marginTop:8,alignSelf:'flex-start',padding:'4px 16px'}}
                    onClick={runSIRLocal}>
              ▶️ <span role="img" aria-label="播放">▶️</span> 运行模拟
            </button>

            {showMain && (
              <div style={{marginTop:24}}>
                <SIRModelChart params={params}/>
              </div>
            )}
          </RightPanel>

        </Wrapper>
      </Root>
    </div>
  );
}
