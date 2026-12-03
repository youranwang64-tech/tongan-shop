'use strict';
const stalls = [
 {id:'carriers',no:'01',name:'提袋与丝巾',en:'Carriers & Silk',pic:'scarf',items:['bag','scarf'],copy:'渔港方巾叠在雾蓝色礼盒里，旁边立着渔舟手提袋。点开礼盒看展开的纹样，也可以把两件一起带走。',tags:'渔舟手提纸袋、方巾礼盒'},
 {id:'reading',no:'02',name:'画册与书签',en:'Books & Bookmarks',pic:'book',items:['book','marks'],copy:'一本线装册留给沿途的见闻，一枚细绳书签留下读到的那页。看看封面上的果枝怎样伸进书脊。',tags:'线装小画册、细绳书签'},
 {id:'post',no:'03',name:'纸上通信',en:'The Post Counter',pic:'cards',items:['cards','letters'],copy:'挑三张画卡，把想说的话写在画的背面。也可以连同书签收进蓝封套，做成一份海边来信。',tags:'蓝版画卡、通信纸品礼套'},
 {id:'desk',no:'04',name:'桌上艺品',en:'The Desktop Gallery',pic:'screen',items:['screen','lamp'],copy:'采果图顺着三片折屏铺开，渔舟藏进灯框的几层印片里。近看屏扇的转折，也看看木框里的海浪。',tags:'折叠桌屏、分层故事灯'},
 {id:'gifting',no:'05',name:'蓝瓷小摊',en:'The Porcelain Counter',pic:'plate',items:['plate','cup'],copy:'把渔舟盛进浅盘，让荔枝树绕着把杯转上一圈。两件白瓷各取一幅画，摆在一桌，又成了同一片蓝。',tags:'渔舟纹浅盘、荔枝园把杯'}
];
let currentStall='carriers';
function stallFor(id){return stalls.find(s=>s.items.includes(id))}
function homeStall(stall) {
  return `<a class="home-stall" href="#stall/${stall.id}"><div class="stall-thumb">${productImage(byId[stall.pic],'stall-img')}</div><div class="stall-caption"><small>${stall.no}</small><h3>${stall.name}</h3></div><p>${stall.tags}</p></a>`;
}
function renderMarket(stall) {
  currentStall=stall?stall.id:'';
  const all=!stall;
  document.querySelector('.stall-list').hidden=!all;
  $('stall-shelf').hidden=all;
  $('view-caption').textContent=all?'院落全景':stall.no+' 号 · '+stall.name;
  $('stall-list').innerHTML=stalls.map(s=>`<a href="#stall/${s.id}"><small>${s.no}</small><strong>${s.name}</strong><span>${s.tags}</span><i>↗</i></a>`).join('');
  if(stall){
    const paired={carriers:'notebook',reading:'notebook',post:'post',desk:'night',gifting:'teatable'}[stall.id];
    const next=stalls[(stalls.indexOf(stall)+1)%stalls.length];
    const special=stall.id==='post'?'<a class="under" href="#p/letters/gift?stall=post">写赠言 ↗</a>':'<a class="under" href="#gift/'+paired+'">看礼物搭配 ↗</a>';
    $('stall-shelf').innerHTML=`<article class="shelf-layout"><div class="stall-intro"><span class="kicker">摊位 ${stall.no}　/　${stall.en}</span><h2>${stall.name}</h2><p>${stall.copy}</p></div><div class="shelf-goods">${stall.items.map(id=>tile(byId[id],stall.id)).join('')}</div><div class="stall-service">${special}</div></article><nav class="aisle" aria-label="继续逛摊"><a href="#market">回到全院</a><a href="#stall/${next.id}">下一摊　${next.name} →</a></nav>`;
  }
  window.dispatchEvent(new CustomEvent('boothchange',{detail:currentStall}));
  if(!$('venue-script')){
    const script=document.createElement('script');script.id='venue-script';script.src='assets/venue.js?v=4';
    script.onerror=()=>{document.querySelector('.venue-fallback').alt='院落模型预览，可从摊位名录浏览商品';};document.head.append(script);
  }
}
const giftSets = [
  {id:'teatable',title:'一席蓝瓷',items:['plate','cup'],copy:'浅盘留住海面，把杯围出一片果园，两种笔触一起摆上茶桌。'},
  {id:'depart',title:'带上海风',items:['scarf','bag'],copy:'把渔港方巾礼盒放进渔舟纸袋，两幅海边的画就成了一份礼物。'},
  {id:'post', title:'寄给笔友', items:['cards','marks'], copy:'三张画卡分给三封信，三枚书签可以随信夹进去。'},
  {id:'notebook', title:'街上拾记', items:['book','bag'], copy:'出门提上渔舟纸袋，沿途的小票、随笔和速写都收进采果画册。'},
  {id:'window', title:'窗边一景', items:['screen','marks'], copy:'书签记住刚读到的那一页。摊开桌屏，窗边便多了一处果园。'},
  {id:'night', title:'夜读一角', items:['lamp','book'], copy:'留一盏渔舟灯在桌上，在小画册里写下睡前最后一句话。'}
];
const caps = [{label:'50 元以内', value:50},{label:'100 元以内',value:100},{label:'不限预算',value:Infinity}];
const extraKeywords = {plate:'盘子 青花 渔舟 餐具 瓷盘 盘碟',cup:'杯子 青花 马克杯 茶杯 荔枝 果园 陶瓷',scarf:'丝巾 纺织 织物 真丝 配饰 围巾 渔港',
  letters:'渔舟 海岸 赠礼 贺卡 信封 海边 写信', cards:'明信片 渔舟 荔枝 出海 写信', bag:'海岸 手提袋 渔船',
  book:'荔枝 果园 手账 记事本', marks:'荔枝 渔舟 读书 果园', screen:'荔枝 果园 屏风 摆件',lamp:'海浪 夜读 桌灯 阅读'
};
let budget = 100, chosenSet = 'post';
function setCost(set) {
  return set.items.reduce((sum,id)=>sum + byId[id].variants[0][1],0);
}

function renderGiftPicker() {
  const eligible = giftSets.filter(g=>setCost(g)<=budget);
  const set = eligible.find(g=>g.id===chosenSet) || eligible[0];
  chosenSet = set.id;
  $('budgets').innerHTML = caps.map((c,i)=>`<button data-cap="${i}" aria-pressed="${budget===c.value}">${c.label}</button>`).join('');
  $('gift-choices').innerHTML = eligible.map(g=>`<button data-set="${g.id}" aria-pressed="${g===set}"><span>${g.title}</span><small>¥${setCost(g)}</small></button>`).join('');
  $('gift-result').innerHTML = `<div class="bundle-view">${set.items.map(id=>`<a href="#p/${id}" aria-label="看${byId[id].name}"><img src="assets/${id}.webp" alt="${byId[id].name}"></a>`).join('<b aria-hidden="true">＋</b>')}</div>
  <div class="bundle-copy"><h3>${set.title}</h3><p>${set.copy}</p><ul>${set.items.map(id=>`<li><a href="#p/${id}">${byId[id].name} ↗</a><small>${byId[id].variants[0][0]} × 1</small></li>`).join('')}</ul><div class="bundle-buy"><span>两件合计 <b>¥${setCost(set)}</b></span><button class="primary" id="add-set">整组加入购物袋 ＋</button></div><small id="gift-status" role="status"></small></div>`;
}
function pickGiftFromHall(id) {
  const set=giftSets.find(g=>g.id===id);
  if(!set)return;
  budget=caps.find(c=>setCost(set)<=c.value).value;
  chosenSet=id;
  renderGiftPicker();
}
function putSetInBag() {
  const selected=giftSets.find(g=>g.id===chosenSet);
  if(selected.items.some(id=>bag.some(r=>r.id===id && r.v===0 && !r.msg && r.n>=99))) {
    $('gift-status').textContent='购物袋中有一款已达 99 件，请先调整数量。'; return;
  }
  selected.items.forEach(id=>addLine(id,0,1,''));
  persist();openBag();
}
function fairBoot() {
  $('home-stalls').innerHTML=stalls.map(homeStall).join('');
  renderGiftPicker();
  $('budgets').addEventListener('click',e=>{
    const b=e.target.closest('[data-cap]');if(!b)return;
    budget=caps[Number(b.dataset.cap)].value;renderGiftPicker();
    $('budgets').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  });
  $('gift-choices').addEventListener('click',e=>{
    const b=e.target.closest('[data-set]');if(!b)return;
    chosenSet=b.dataset.set;renderGiftPicker();
    $('gift-choices').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  });
  $('gift-result').addEventListener('click',e=>{if(e.target.closest('#add-set'))putSetInBag()});
  $('search').addEventListener('input',listing);$('sort').addEventListener('change',listing);
}

