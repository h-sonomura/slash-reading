/* slash-reading スラッシュリーディング練習ウィジェット ロジック（CDN配置用・静的）
 * インライン側で window.SLR_SESSION = { level:'b730', problems:[...] } を入れてから読み込む。
 * SLR_SESSION が無い場合は下部の DEFAULT_SESSION で単体動作する。
 * 画面・CSS・採点・レポートはすべてここに固定。問題データだけが毎回変わる。 */
(function(){
  var CSS = `
*{box-sizing:border-box;margin:0;padding:0}
#app{max-width:680px;margin:0 auto;padding:1rem 0;font-family:var(--font-sans)}
.screen{display:none}.screen.on{display:block}
.top-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}
.badge{font-size:12px;font-weight:500;padding:4px 10px;border-radius:20px;background:var(--color-background-secondary);color:var(--color-text-secondary)}
.prog{font-size:13px;color:var(--color-text-secondary)}
.hint{font-size:13px;color:var(--color-text-secondary);text-align:center;margin-bottom:12px}
.sent-area{background:var(--color-background-secondary);border-radius:var(--border-radius-lg);padding:1.25rem;min-height:80px;display:flex;flex-wrap:wrap;align-items:center;line-height:3}
.w{font-size:19px;font-weight:500;color:var(--color-text-primary);padding:2px 1px}
.toeic-w{font-size:19px;font-weight:500;color:var(--color-text-info);padding:2px 1px;border-bottom:1.5px dotted var(--color-border-info)}
.gap{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:2px 7px;min-width:22px;height:38px;border-radius:6px;transition:background .12s;vertical-align:middle}
.gap:hover{background:var(--color-background-info)}
.gap .sc{font-size:24px;font-weight:500;color:var(--color-text-info)}
.gap .dot{width:3px;height:3px;border-radius:50%;background:var(--color-border-secondary)}
.legend{font-size:11px;color:var(--color-text-secondary);margin-top:8px;text-align:right}
.legend span{color:var(--color-text-info);border-bottom:1.5px dotted var(--color-border-info)}
.btn-row{display:flex;gap:10px;margin-top:1.25rem}
button{cursor:pointer;border-radius:var(--border-radius-md);font-size:14px;font-weight:500;padding:9px 18px;transition:all .15s;border:0.5px solid var(--color-border-secondary);background:transparent;color:var(--color-text-primary)}
button:hover{background:var(--color-background-secondary)}
button.primary{background:var(--color-background-info);border-color:var(--color-border-info);color:var(--color-text-info)}
button.primary:hover{opacity:.85}
button:active{transform:scale(.98)}
.score-wrap{text-align:center;margin-bottom:1.25rem}
.score-num{font-size:34px;font-weight:600}
.score-msg{font-size:14px;color:var(--color-text-secondary);margin-top:4px}
.section-label{font-size:11px;font-weight:500;color:var(--color-text-tertiary);text-transform:uppercase;letter-spacing:.05em;margin:1.1rem 0 8px}
.correct-disp{background:var(--color-background-secondary);border-radius:var(--border-radius-lg);padding:1rem 1.25rem;display:flex;flex-wrap:wrap;align-items:center;line-height:2.8}
.correct-disp .w,.correct-disp .toeic-w{font-size:17px}
.slash-mark{font-size:21px;font-weight:500;color:var(--color-text-info);margin:0 3px}
.err-box{background:var(--color-background-warning);border-radius:0 var(--border-radius-md) var(--border-radius-md) 0;border-left:3px solid var(--color-border-warning);padding:12px 14px;margin-top:1rem}
.err-box .etitle{font-size:12px;font-weight:500;color:var(--color-text-warning);margin-bottom:6px}
.err-item{font-size:13px;color:var(--color-text-primary);margin:5px 0 5px 4px;line-height:1.6}
.err-sub{font-size:12px;color:var(--color-text-secondary);margin-top:2px;display:block}
.tip-box{font-size:12px;color:var(--color-text-secondary);margin-top:8px;padding:8px 12px;background:var(--color-background-secondary);border-radius:var(--border-radius-md);line-height:1.6}
.chunk-list{list-style:none;margin-top:8px}
.chunk-item{display:flex;gap:10px;padding:10px 12px;border-radius:var(--border-radius-md);background:var(--color-background-primary);border:0.5px solid var(--color-border-tertiary);margin-bottom:8px;align-items:flex-start}
.cnum{width:22px;height:22px;border-radius:50%;background:var(--color-background-info);color:var(--color-text-info);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:500;flex-shrink:0;margin-top:1px}
.cen{font-size:15px;font-weight:500;color:var(--color-text-primary)}
.cja{font-size:13px;color:var(--color-text-info);margin-top:2px}
.ctype{font-size:11px;color:var(--color-text-tertiary);margin-top:2px}
.ctoeic{font-size:11px;color:var(--color-text-success);margin-top:3px}
.tl-box{background:var(--color-background-info);border-radius:var(--border-radius-md);padding:10px 14px;margin-top:8px}
.tl-label{font-size:11px;color:var(--color-text-info);font-weight:500;margin-bottom:3px}
.tl-text{font-size:14px;color:var(--color-text-primary)}
.cat-row{margin-bottom:12px}
.cat-head{display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px}
.cat-name{color:var(--color-text-primary);font-weight:500}
.cat-pct{color:var(--color-text-secondary)}
.bar{height:8px;border-radius:6px;background:var(--color-background-secondary);overflow:hidden}
.bar i{display:block;height:100%;border-radius:6px}
.weak-box{background:var(--color-background-warning);border-left:3px solid var(--color-border-warning);border-radius:0 var(--border-radius-md) var(--border-radius-md) 0;padding:12px 14px;margin:1rem 0}
.weak-box .wt{font-size:12px;font-weight:500;color:var(--color-text-warning);margin-bottom:4px}
.weak-box .ww{font-size:14px;color:var(--color-text-primary)}
.sum-box{background:var(--color-background-secondary);border-radius:var(--border-radius-md);padding:10px 12px;font-size:12px;color:var(--color-text-secondary);margin-top:8px;word-break:break-all;font-family:var(--font-mono,monospace)}
.sub{font-size:13px;color:var(--color-text-secondary)}
`;
  var HTML = `
<div id="app">
<div id="screen-practice" class="screen">
  <div class="top-bar"><span id="badge" class="badge"></span><span id="prog" class="prog"></span></div>
  <p class="hint">単語の間をタップして <strong>/</strong> を入れてください（意味のまとまりの境界）</p>
  <div id="sent" class="sent-area"></div>
  <p class="legend"><span>下線の単語</span> = TOEIC頻出単語（銀フレ/金フレ）</p>
  <div class="btn-row">
    <button class="primary" onclick="slrSubmit()" style="flex:2">答え合わせ</button>
    <button onclick="slrClear()" style="flex:1">リセット</button>
  </div>
</div>
<div id="screen-result" class="screen">
  <div id="result-body"></div>
  <div class="btn-row">
    <button class="primary" id="next-btn" onclick="slrNext()" style="flex:1">次の問題</button>
  </div>
</div>
<div id="screen-report" class="screen">
  <div id="report-body"></div>
  <div class="btn-row">
    <button class="primary" onclick="slrCopySummary()" style="flex:1"><i class="ti ti-copy" aria-hidden="true"></i> 結果をコピー</button>
    <button onclick="slrRetry()" style="flex:1"><i class="ti ti-rotate" aria-hidden="true"></i> もう一度</button>
  </div>
  <p class="sub" style="text-align:center;margin-top:10px">「もう一度」＝同じ問題をシャッフルして再挑戦。<br><b>新しい問題・別の難易度</b>が欲しい時は、チャットで「新しい問題」と伝えてください。</p>
</div>
</div>
`;
  var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
  var root=document.getElementById('slr');
  if(!root){root=document.createElement('div');root.id='slr';document.body.appendChild(root);}
  root.innerHTML=HTML;
})();

const SLR_LVNAME={b600:'基礎(〜600)',b730:'中級(730)',b800:'上級(800+)'};

// 単体動作用フォールバック（インラインの window.SLR_SESSION が最優先）
const SLR_DEFAULT_SESSION={level:'b730',problems:[
  {words:["Although","the","merger","was","announced","last","month,","several","key","details","remain","confidential."],
   toeic:[2,4,10,11],sl:[6],
   chunks:[
     {en:"Although the merger was announced last month,",ja:"合併は先月発表されたが",type:"譲歩の副詞節（接続詞＋受動態）",vocab:"merger（合併）/ announce（発表する）"},
     {en:"several key details remain confidential.",ja:"いくつかの重要な詳細は秘密のままである",type:"主節（SVC・remain＋形容詞）",vocab:"confidential（秘密の）",bcat:"接続詞節"}],
   tl:"合併は先月発表されたものの、いくつかの重要な詳細はまだ公開されていません。",
   bad:[{p:0,m:"接続詞（Although）の直後にはスラッシュを入れません。接続詞は節全体を導きます。"},
        {p:3,m:"be（was）と過去分詞（announced）の間は切りません。受動態はひとまとまりです。"}]}
]};

let slrLevel=null,slrQueue=[],slrIdx=0,slrSlashes=new Set(),slrResults=[];

function slrShow(id){document.querySelectorAll('#slr .screen').forEach(s=>s.classList.remove('on'));document.getElementById('screen-'+id).classList.add('on');}
function slrShuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function slrStart(){
  const ses=(typeof window!=='undefined'&&window.SLR_SESSION)?window.SLR_SESSION:SLR_DEFAULT_SESSION;
  slrLevel=ses.level||'b730';
  slrQueue=slrShuffle(ses.problems||[]);slrIdx=0;slrResults=[];
  if(!slrQueue.length){document.getElementById('slr').innerHTML='<p style="font-family:var(--font-sans);color:var(--color-text-secondary);padding:1rem">問題がありません。チャットで条件を選び直してください。</p>';return;}
  slrShow('practice');slrLoad();
}
function slrRetry(){slrQueue=slrShuffle(slrQueue);slrIdx=0;slrResults=[];slrShow('practice');slrLoad();}

function slrProb(){return slrQueue[slrIdx];}
function slrIsToeic(p,i){return p.toeic&&p.toeic.includes(i);}

function slrLoad(){
  slrSlashes=new Set();
  document.getElementById('badge').textContent=SLR_LVNAME[slrLevel]||slrLevel;
  document.getElementById('prog').textContent=(slrIdx+1)+' / '+slrQueue.length;
  slrRender();
}

function slrRender(){
  const p=slrProb();let h='';
  p.words.forEach((w,i)=>{
    h+=`<span class="${slrIsToeic(p,i)?'toeic-w':'w'}">${w}</span>`;
    if(i<p.words.length-1){
      h+=`<span class="gap" onclick="slrTog(${i})">${slrSlashes.has(i)?'<span class="sc">/</span>':'<span class="dot"></span>'}</span>`;
    }
  });
  document.getElementById('sent').innerHTML=h;
}
function slrTog(i){slrSlashes.has(i)?slrSlashes.delete(i):slrSlashes.add(i);slrRender();}
function slrClear(){slrSlashes=new Set();slrRender();}

function slrSubmit(){
  const p=slrProb();
  const correct=new Set(p.sl);
  const hits=[...correct].filter(x=>slrSlashes.has(x));
  const miss=[...correct].filter(x=>!slrSlashes.has(x));
  const extra=[...slrSlashes].filter(x=>!correct.has(x));
  // 採点: 余分なスラッシュは1本につき1箇所ぶん減点（0%未満にはしない）
  const pct=Math.max(0,Math.round((hits.length-extra.length)/correct.size*100));
  const perfect=miss.length===0&&extra.length===0;

  // 境界タイプ別の記録（正解位置ごとに hit/miss、余分は本数のみ）
  const perBoundary=p.sl.map((pos,ci)=>({bcat:(p.chunks[ci+1]&&p.chunks[ci+1].bcat)||'その他',hit:slrSlashes.has(pos)}));
  slrResults.push({perfect,perBoundary,extras:extra.length});

  let h=`<div class="score-wrap"><div class="score-num" style="color:${perfect?'var(--color-text-success)':pct>=60?'var(--color-text-warning)':'var(--color-text-danger)'}">${perfect?'正解':pct+'%'}</div>`;
  h+=`<div class="score-msg">${perfect?'完璧です！':'正解: '+hits.length+'/'+correct.size+'箇所'+(extra.length?' ｜ 余分: '+extra.length+'箇所（減点）':'')+(miss.length?' ｜ 入れ忘れ: '+miss.length+'箇所':'')}</div></div>`;

  h+='<div class="section-label">正解のスラッシュ位置</div><div class="correct-disp">';
  p.words.forEach((w,i)=>{
    h+=`<span class="${slrIsToeic(p,i)?'toeic-w':'w'}">${w}</span>`;
    if(i<p.words.length-1&&correct.has(i))h+='<span class="slash-mark">/</span>';
  });
  h+='</div>';

  if(miss.length||extra.length){
    h+='<div class="err-box"><div class="etitle"><i class="ti ti-zoom-question" aria-hidden="true"></i> 間違いの分析</div>';
    if(miss.length){
      h+='<div class="err-item"><strong>入れ忘れたスラッシュ</strong></div>';
      miss.forEach(pos=>{
        const ci=p.sl.indexOf(pos);const nc=ci>=0?p.chunks[ci+1]:null;
        h+=`<div class="err-item" style="margin-left:8px">「${p.words[pos]} ｜ ${p.words[pos+1]||''}」の間で切れていません`;
        if(nc)h+=`<span class="err-sub">→ ここから「${nc.type}」${nc.bcat?'（境界タイプ: '+nc.bcat+'）':''}が始まります</span>`;
        h+='</div>';
      });
    }
    if(extra.length){
      h+='<div class="err-item" style="margin-top:8px"><strong>余分なスラッシュ</strong></div>';
      extra.forEach(pos=>{
        const bd=p.bad&&p.bad.find(b=>b.p===pos);
        if(bd)h+=`<div class="err-item" style="margin-left:8px">「${p.words[pos]} / ${p.words[pos+1]||''}」<span class="err-sub">→ ${bd.m}</span></div>`;
        else h+=`<div class="err-item" style="margin-left:8px">「${p.words[pos]} / ${p.words[pos+1]||''}」は不要です<span class="err-sub">→ この2語はひとまとまりとして読みましょう</span></div>`;
      });
    }
    const tip=miss.length&&!extra.length?'句・節の始まり（前置詞句・接続詞・不定詞句など）を意識してスラッシュを入れましょう。':
              extra.length&&!miss.length?'スラッシュの入れすぎは減点です。意味のまとまりをもっと大きく捉えましょう。':
              '句・節の境界（接続詞・前置詞句・関係詞節など）を基準にスラッシュを入れましょう。';
    h+=`<div class="tip-box"><i class="ti ti-bulb" aria-hidden="true"></i> ${tip}</div></div>`;
  }

  h+='<div class="section-label">チャンクの解説</div><ul class="chunk-list">';
  h+=p.chunks.map((c,i)=>`<li class="chunk-item"><div class="cnum">${i+1}</div><div style="flex:1;min-width:0"><div class="cen">${c.en}</div><div class="cja">→ ${c.ja}</div><div class="ctype"><i class="ti ti-bookmark" aria-hidden="true"></i> ${c.type}</div>${c.vocab?`<div class="ctoeic"><i class="ti ti-vocabulary" aria-hidden="true"></i> ${c.vocab}</div>`:''}</div></li>`).join('');
  h+='</ul>';
  h+=`<div class="tl-box"><div class="tl-label">全文の意味</div><div class="tl-text">${p.tl}</div></div>`;

  document.getElementById('result-body').innerHTML=h;
  document.getElementById('next-btn').textContent=slrIdx<slrQueue.length-1?'次の問題 →':'結果レポートへ';
  slrShow('result');
}

function slrNext(){slrIdx++;if(slrIdx>=slrQueue.length)slrReport();else{slrShow('practice');slrLoad();}}

function slrReport(){
  const total=slrResults.length,corr=slrResults.filter(r=>r.perfect).length;
  const pct=total?Math.round(corr/total*100):0;
  const extrasTotal=slrResults.reduce((a,r)=>a+r.extras,0);

  // 境界タイプ別 集計
  const stats={};
  slrResults.forEach(r=>r.perBoundary.forEach(b=>{if(!stats[b.bcat])stats[b.bcat]={c:0,t:0};stats[b.bcat].t++;if(b.hit)stats[b.bcat].c++;}));

  let h=`<div class="score-wrap"><div class="score-num" style="color:${pct>=80?'var(--color-text-success)':pct>=60?'var(--color-text-warning)':'var(--color-text-danger)'}">${pct}%</div><div class="score-msg">${total}問中 ${corr}問 完答${extrasTotal?'（余分なスラッシュ 計'+extrasTotal+'本）':''}</div></div>`;

  const entries=Object.entries(stats).sort((a,b)=>(a[1].c/a[1].t)-(b[1].c/b[1].t));
  h+='<div class="section-label">境界タイプ別 正答率</div>';
  entries.forEach(([cat,s])=>{
    const p=Math.round(s.c/s.t*100);
    const col=p>=80?'var(--color-text-success)':p>=60?'var(--color-text-warning)':'var(--color-text-danger)';
    h+=`<div class="cat-row"><div class="cat-head"><span class="cat-name">${cat}</span><span class="cat-pct">${s.c}/${s.t}・${p}%</span></div><div class="bar"><i style="width:${p}%;background:${col}"></i></div></div>`;
  });

  const weak=entries.filter(([c,s])=>s.c/s.t<0.6).map(([c])=>c);
  if(extrasTotal>=total)weak.push('スラッシュ過多');
  if(weak.length)h+=`<div class="weak-box"><div class="wt"><i class="ti ti-target" aria-hidden="true"></i> 重点復習したい境界タイプ</div><div class="ww">${weak.join(' / ')}</div></div>`;

  const date=new Date().toISOString().slice(0,10);
  window._slrSummary=`【読解ログ】${date}|${SLR_LVNAME[slrLevel]||slrLevel}|スラッシュリーディング|${total}問中${corr}問(${pct}%)|苦手:${weak.length?weak.join(','):'なし'}`;
  h+=`<div class="section-label">学習ログ（Notion記録用）</div><div class="sum-box" id="slr-sum">${window._slrSummary}</div><p class="sub" style="text-align:left;margin-top:6px">「結果をコピー」してClaudeに貼り付けると履歴に記録されます。</p>`;

  document.getElementById('report-body').innerHTML=h;
  slrShow('report');
}

function slrCopySummary(){
  const t=window._slrSummary||'';
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>slrFlashCopied()).catch(()=>slrSelectSum());}
  else slrSelectSum();
}
function slrFlashCopied(){const b=event.target.closest('button');const o=b.innerHTML;b.innerHTML='<i class="ti ti-check"></i> コピーしました';setTimeout(()=>b.innerHTML=o,1500);}
function slrSelectSum(){const el=document.getElementById('slr-sum');const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);}

// 起動：直行モード（選択画面なし・いきなり問題画面）
slrStart();
