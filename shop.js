'use strict';
const catalog=[
{id:'english-interview',title:'外贸英语面试实战手册',category:'求职英语',price:19.9,format:'PDF / Word（计划）',desc:'面向外贸求职者的英语面试表达练习。',outline:['英文自我介绍','常见面试问题与参考回答','贸易术语与情景表达'],buyUrl:''},
{id:'outreach',title:'外贸自主开发模板包',category:'外贸实操',price:29.9,format:'PDF / Excel（计划）',desc:'从客户筛选到首次触达与跟进的工作模板。',outline:['客户背调清单','开发信结构','客户跟进记录表'],buyUrl:''},
{id:'ai-workflow',title:'AI 办公效率提示词手册',category:'AI 效率',price:9.9,format:'PDF（计划）',desc:'适用于日常信息整理、写作与任务规划的提示词。',outline:['信息整理','文案润色','任务拆解'],buyUrl:''}
];
const $=id=>document.getElementById(id);
function node(tag,text,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;}
function show(p){$('detailTitle').textContent=p.title;$('detailDesc').textContent=p.desc+' · '+p.format;$('outline').replaceChildren(...p.outline.map(x=>node('li',x)));$('purchase').textContent='当前为计划商品，尚未开放购买。';if(p.buyUrl){try{const u=new URL(p.buyUrl);if(u.protocol==='https:'){const a=node('a','前往购买');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';$('purchase').replaceChildren(a);}}catch{}}$('detail').showModal();}
function render(){const q=$('search').value.trim().toLowerCase(),c=$('category').value;const items=catalog.filter(p=>(!c||p.category===c)&&[p.title,p.desc,p.category].join(' ').toLowerCase().includes(q));$('count').textContent=items.length+' 项资料';$('products').replaceChildren(...items.map(p=>{const card=node('article','','product');card.append(node('div',p.title,'cover'),node('h3',p.title),node('p',p.category+' · '+p.format,'muted'),node('p',p.desc),node('p','参考价 ¥'+p.price.toFixed(2),'price'));const actions=node('div','','actions'),preview=node('button','查看目录','primary'),buy=node('button','购买状态');preview.addEventListener('click',()=>show(p));buy.addEventListener('click',()=>show(p));actions.append(preview,buy);card.append(actions);return card;}));}
$('search').addEventListener('input',render);$('category').addEventListener('change',render);render();
