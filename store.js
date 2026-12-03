'use strict';
const products = [
 {id:'letters',name:'海边来信 · 纸品礼套',en:'Letters from the Coast',cat:'礼套',art:'sea',material:'棉纹纸、蓝灰色封套',size:'画卡 148 × 105 mm',contents:'三张画卡、三枚书签与一只蓝色封套。渔船、荔枝树和海浪各占一张，翻过来，背面留给你的字。',variants:[['标准装',39,'画卡、书签及封套各一组。'],['赠礼装',45,'另配一张空白赠言卡与一条纸腰封。']]},
 {id:'bag',name:'渔舟手提纸袋',en:'Fishing Boat Paper Carrier',cat:'随身纸品',art:'sea',material:'哑面白卡、棉绳',size:'210 × 260 × 80 mm',contents:'渔船在袋身下半部划过，提起蓝绳时，画里的船也跟着走了。侧面折口可收平。',variants:[['单只',18,'一只纸袋，折叠收纳。'],['两只装',32,'同款两只。']]},
 {id:'cards',name:'蓝版画卡',en:'Blue Edition Art Cards',cat:'随身纸品',art:'boats',material:'双面未涂布卡纸',size:'148 × 105 mm',contents:'把渔舟、采果和出海各印成一张。正面保留画里的笔触，背面留白，可以寄出，也可以摆上书桌。',variants:[['三张一套',26,'三种画面各一张。'],['六张一套',46,'三种画面各两张。']]},
 {id:'screen',name:'采果图三扇屏',en:'Orchard Folding Screen',cat:'桌上物件',art:'lychee',material:'印绘纸、轻木框',size:'展开 270 × 170 mm',contents:'果筐和树枝分落在三扇屏上。放在桌角时，略收两翼，中间的采果人便往前站了一步。',variants:[['三扇一组',86,'一组可折叠桌屏。']]},
 {id:'marks',name:'海岸与果园书签',en:'Coast and Orchard Bookmarks',cat:'随身纸品',art:'lychee',material:'厚卡纸、棉线',size:'45 × 150 mm',contents:'一枚留下树梢，一枚留下船头。三种窄长画幅各配一根细绳，合上书也找得回上次读到的地方。',variants:[['三枚一组',16,'三种图案各一枚。'],['两组',28,'共六枚，适合分送。']]},
 {id:'lamp',name:'渔舟分层故事灯',en:'Fishing Boat Light Box',cat:'桌上物件',art:'sea',material:'木框、分层印片',size:'180 × 150 × 55 mm',contents:'船身、浪尖和远景分在几层印片上。光从纸后透出来，画里的水面有了前后。',variants:[['木色灯框',128,'木色框体一件。']]},
 {id:'book',name:'采果线装小画册',en:'Orchard Thread-bound Book',cat:'随身纸品',art:'lychee',material:'纹理纸、棉线装订',size:'105 × 148 mm',contents:'把果园里的局部留在封面，内页用来写、画或贴一张票根。蓝线从书脊穿过，线脚也成了封面的一部分。',variants:[['单册',38,'一册，空白内页。']]}
];
const byId = Object.fromEntries(products.map(p=>[p.id,p]));
const $ = id=>document.getElementById(id);
const storageKey='tongan-editions.bag.v1';
let bag=[], category='全部', active=null, variant=0, qty=1, view='product', message='';
const isGift=()=>active?.id==='letters' && variant===1;
function escaped(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))};
function loadBag(){
 try{
  const rows=JSON.parse(localStorage.getItem(storageKey)||'[]');
  return Array.isArray(rows)?rows.filter(r=>r && byId[r.id] && Number.isInteger(r.v) && byId[r.id].variants[r.v] && Number.isInteger(r.n) && r.n>0 && r.n<=99).map(r=>({...r,msg:typeof r.msg==='string'?r.msg.slice(0,48):''})):[];
 }catch{return []}
}
bag=loadBag();
function still(){
 return '<div class="still" role="img" aria-label="海边来信纸品礼套，蓝色封套、渔舟画卡和细绳书签"><div class="envelope"><div><span class="env-name">海边来信</span><br><span class="env-type">LETTERS FROM THE COAST</span></div><div class="env-waves"></div></div>'+[['pc1','boats','出海','02'],['pc2','sea','渔舟','01']].map(([cls,img,title,no])=>'<div class="postcard '+cls+'"><img alt="" src="assets/'+img+'.webp"><small>同安画集　／　'+title+'<em>PL. '+no+'</em></small></div>').join('')+'<div class="marker"><b>同安画集</b><img src="assets/lychee.webp" alt=""></div></div>';
}
function productImage(p,cls='prod-image'){
 return p.id==='letters'?still():'<img class="'+cls+'" src="assets/'+p.id+'.webp" alt="'+p.name+'的产品样机">';
}
function tile(p){return '<a class="tile" href="#p/'+p.id+'">'+productImage(p,'tile-img')+'<div class="tile-info"><h3>'+p.name+'</h3><span class="price">¥'+p.variants[0][1]+'</span></div><small>'+p.variants[0][0]+'</small></a>'}
function listing(){
 const cats=['全部','随身纸品','桌上物件','礼套'];
 document.querySelector('.filters').innerHTML=cats.map(c=>'<button data-cat="'+c+'" aria-pressed="'+(category===c)+'">'+c+'</button>').join('');
 $('grid').innerHTML=products.filter(p=>category==='全部'||p.cat===category).map(tile).join('');
}
function stepper(n,scope,label){return '<div class="stepper" role="group" aria-label="'+label+'"><button data-step="-1" '+scope+(n<=1?' disabled':'')+' aria-label="减少一件">−</button><output>'+n+'</output><button data-step="1" '+scope+(n>=99?' disabled':'')+' aria-label="增加一件">+</button></div>'}
function detail(p){
 $('product').innerHTML='<nav class="crumb" aria-label="面包屑"><a href="#shop">全部选品</a><span>/</span><span>'+p.cat+'</span></nav><div class="product-row"><div><div class="stage"></div><div class="gallery-choices"><button data-view="product">商品全貌</button><button data-view="art">画面细节</button></div></div><div class="pinfo"><span class="folio">'+p.cat+'</span><h1>'+p.name+'</h1><div class="subeng">'+p.en+'</div><div class="big-price"></div><p class="desc">'+p.contents+'</p><dl class="specs"><div><dt>材质</dt><dd>'+p.material+'</dd></div><div><dt>尺寸</dt><dd>'+p.size+'</dd></div></dl><fieldset class="opts"><legend>选择规格</legend>'+p.variants.map((v,i)=>'<button data-opt="'+i+'">'+v[0]+'</button>').join('')+'</fieldset><div class="variantnote"></div><div id="personalise" hidden><label for="message">赠言卡 <small>选填 · 最多 48 字</small></label><textarea rows="2" maxlength="48" id="message" placeholder="写下想随礼物送出的话"></textarea><div class="giftcard"><div class="giftstrip"></div><div class="giftpaper"><span>A NOTE FOR YOU</span><p id="inscription"></p><i>同安画集</i></div></div></div><div class="buyrow"><div id="units" style="display:flex"></div><button class="primary" id="add">加入购物袋 <span>＋</span></button></div></div></div><section class="p-reco"><h2>你也许会喜欢</h2><div class="grid">'+products.filter(item=>item!==p).sort((a,b)=>Number(b.cat===p.cat)-Number(a.cat===p.cat)).slice(0,3).map(tile).join('')+'</div></section>';
 showView(); updateOptions();
}
function showView(){
 document.querySelector('.stage').innerHTML=view==='art'?'<img class="prod-image art-detail" src="assets/'+active.art+'.webp" alt="'+active.name+'的蓝版图案细节">':productImage(active);
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
}
function updateOptions(){
 const opt=active.variants[variant];
 document.querySelector('.big-price').textContent='¥'+opt[1];
 document.querySelector('.variantnote').textContent=opt[2];
 document.querySelectorAll('[data-opt]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.opt)===variant)));
 $('personalise').hidden=!isGift();
 if(isGift()){$('message').value=message;showMessage()}
 const controls=$('units');
 if(!controls.firstChild)controls.innerHTML=stepper(qty,'data-item','商品数量');
 else{controls.querySelector('output').textContent=qty;controls.querySelector('[data-step="-1"]').disabled=qty<=1;controls.querySelector('[data-step="1"]').disabled=qty>=99}
}
function route(){
 const p=byId[location.hash.startsWith('#p/')?location.hash.slice(3):''];
 $('product').hidden=!p;$('home').hidden=!!p;
 document.title=p?p.name+' · 同安画集商店':'同安画集 · 设计商店';
 if(p){active=p;variant=0;qty=1;view='product';message='';detail(p)}
 if(location.hash==='#shop')requestAnimationFrame(()=>$('shop').scrollIntoView({behavior:'instant'}));
 else if(location.hash!=='#main')window.scrollTo({top:0,behavior:'instant'});
}
function showMessage(){$('inscription').textContent=message.trim()||'愿这阵海风，也吹到你那里。'}
document.addEventListener('input',e=>{if(e.target.id==='message'){message=e.target.value;showMessage()}});
function count(){return bag.reduce((s,r)=>s+r.n,0)}
function total(){return bag.reduce((s,r)=>s+byId[r.id].variants[r.v][1]*r.n,0)}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(bag))}catch{}
 $('count').textContent=count();
}
function drawBag(){
 const box=$('cart-content');
 if(!bag.length){box.innerHTML='<div class="empty"><h3>购物袋还是空的</h3><button class="primary" id="browse">去挑选商品 ↗</button></div>';return}
 box.innerHTML=bag.map((r,i)=>{
  const p=byId[r.id],v=p.variants[r.v];
  return '<article class="lineitem">'+productImage(p,'li-image')+'<div><h3>'+p.name+'</h3><p>'+v[0]+' · ¥'+v[1]+' / 件</p>'+(r.msg?'<p class="quoted">赠言　'+escaped(r.msg)+'</p>':'')+stepper(r.n,'data-row="'+i+'"',p.name+'数量')+'</div><div><span class="price">¥'+v[1]*r.n+'</span><button class="remove" data-remove="'+i+'" aria-label="移除'+p.name+'">移除</button></div></article>';
 }).join('')+'<div class="summary"><span>商品小计 · '+count()+' 件</span><strong>¥'+total()+'</strong></div><div class="cart-actions"><button id="download" class="primary">保存选购清单 ↓</button><p class="note">清单将下载到你的设备。样站暂未开放付款。</p><p id="saved" role="status" class="saved"></p></div>';
}
function openBag(){drawBag();if(!$('cart').open)$('cart').showModal();document.body.style.overflow='hidden'}
function saveList(){
 const rows=bag.map(r=>{const p=byId[r.id],v=p.variants[r.v];return p.name+'　'+v[0]+'　¥'+v[1]+' × '+r.n+'　¥'+v[1]*r.n+(r.msg?'　赠言：'+r.msg:'')});
 const content=['同安画集　|　选购清单','',...rows,'','商品小计　¥'+total(),'样站提案价，未下单、未付款。'].join('\r\n');
 const u=URL.createObjectURL(new Blob(['\uFEFF',content],{type:'text/plain;charset=utf-8'}));
 const link=document.createElement('a');link.href=u;link.download='同安画集_选购清单.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);$('saved').textContent='已生成选购清单。';
}
$('campaign').innerHTML=still();listing();$('count').textContent=count();route();
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{if(e.key===storageKey||e.key===null){bag=loadBag();$('count').textContent=count();if($('cart').open)drawBag()}});
$('cart').addEventListener('close',()=>{document.body.style.overflow=''});
$('cart').addEventListener('click',e=>{if(e.target===$('cart') && e.clientX<$('cart').getBoundingClientRect().left)$('cart').close()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(b.id==='bag-open'){openBag();return}
 if(b.id==='close'){$('cart').close();return}
 if(b.id==='browse'){$('cart').close();location.hash='shop';return}
 if(b.id==='download'){saveList();return}
 if(d.cat){category=d.cat;listing();document.querySelector('[data-cat="'+category+'"]').focus({preventScroll:true});return}
 if(d.view){view=d.view;showView();return}
 if(d.opt!==undefined){variant=Number(d.opt);updateOptions();return}
 if(d.step && d.item!==undefined){qty=Math.min(99,Math.max(1,qty+Number(d.step)));updateOptions();return}
 if(b.id==='add'){
  const msg=isGift()?message.trim():'';
  const r=bag.find(i=>i.id===active.id&&i.v===variant&&(i.msg||'')===msg);
  if(r)r.n=Math.min(99,r.n+qty);else bag.push({id:active.id,v:variant,n:qty,msg});
  persist();openBag();return;
 }
 if(d.step && d.row!==undefined){const r=bag[Number(d.row)];r.n=Math.min(99,Math.max(1,r.n+Number(d.step)));persist();drawBag();const target=$('cart').querySelector('[data-row="'+d.row+'"][data-step="'+d.step+'"]:not(:disabled)')||$('cart').querySelector('[data-row="'+d.row+'"]:not(:disabled)');target?.focus();return}
 if(d.remove!==undefined){bag.splice(Number(d.remove),1);persist();drawBag();($('cart').querySelector('[data-remove]')||$('browse'))?.focus()}
});
