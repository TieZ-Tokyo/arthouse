'use strict';
const serviceData = [
  {
    image:'kitchen', name:['キッチン','Kitchen'],
    text:['調理と片付けをする人がすれ違えるか。振り向いたときに食器に手が届くか。使い方を伺いながら、配置と収納を決めます。','We plan work surfaces, appliances and storage around how you cook, share the kitchen and clean up.'],
    options:[['キッチンの交換・対面式への変更','New cabinetry and open-plan kitchens'],['食器棚・家電収納の配置','Dish and appliance storage'],['手元を照らす照明とコンセント','Task lighting and outlets']]
  },{
    image:'bathroom', name:['浴室・洗面','Bath & vanity'],
    text:['湯船のまたぎやすさや、洗濯物を運ぶ距離も大切です。浴室と洗面室を一緒に見直し、入浴と家事の動線を整えます。','We consider how you step into the bath, where towels go and how far you carry laundry when planning these adjoining rooms.'],
    options:[['浴槽・ユニットバスの交換','Replacement tubs and bath units'],['洗面台・ミラーの変更','Vanities and mirrors'],['脱衣室の収納と洗濯機の配置','Linen storage and laundry layouts']]
  },{
    image:'toilet', name:['トイレ','Toilet'],
    text:['限られた広さの中で、扉の開き方や立ち座りのスペースを確かめます。日々の掃除がしやすい床や壁も選べます。','In a compact room, door clearance and space to sit or stand make a difference. We look at those details alongside easy-care finishes.'],
    options:[['便器・手洗い器の交換','Fixtures and hand basins'],['壁紙・床材の張り替え','Wall and floor finishes'],['手すり・収納棚の設置','Grab bars and storage']]
  },{
    image:'interior', name:['内装・リビング','Interiors'],
    text:['今ある家具の寸法や、家族が集まる時間帯をもとに、床の素材や間取りを検討します。残したい建具や家具もお知らせください。','We plan the layout and finishes around your furniture, the parts of your home you want to keep and the time you spend together.'],
    options:[['壁・天井のクロス張り替え','Wall and ceiling coverings'],['フローリング・建具の変更','Flooring and doors'],['間取りや間仕切りの見直し','Room layouts and partitions']]
  },{
    image:'lighting', name:['照明','Lighting'],
    text:['作業をするときの明るさと、食卓を囲むときの落ち着き。過ごし方に合わせて、光の向きや色、スイッチの位置を考えます。','We balance focused light for tasks with softer light at the table, considering direction, colour temperature and switch placement.'],
    options:[['ダウンライト・間接照明','Downlights and concealed lighting'],['ダイニングのペンダント照明','Dining pendants'],['調光・スイッチ位置の見直し','Dimmers and switch placement']]
  },{
    image:'storage', name:['収納・造作家具','Built-ins'],
    text:['収納したい物を測り、使う場所と頻度に合わせて、棚の高さと奥行きを決めます。梁や柱で生まれた隙間も活用できます。','We size shelves for the objects you use and place them within reach. Bespoke joinery can also make use of awkward recesses.'],
    options:[['壁面収納・本棚','Wall units and bookshelves'],['玄関収納・クローゼット','Entryway storage and closets'],['造作カウンター・デスク','Custom counters and desks']]
  },{
    image:'lounge', name:['住まい全体','Whole-home renovation'],
    text:['家の中でよく通る場所や、これからの暮らし方を伺います。水まわりと内装を一緒に検討し、残したい部分と変えたい部分を整理します。','We map how you move through your home and discuss what should stay. Kitchens, bathrooms and living spaces are then planned together.'],
    options:[['間取り・生活動線の見直し','Layout and circulation'],['水まわりと内装の一体改修','Coordinated room and utility upgrades'],['照明・収納を含む空間全体の計画','An integrated plan for lighting and storage']]
  }
];
const stages = [
  [['ご相談','Consultation'],['気になる場所や、ご希望の時期・ご予算を伺います。今の状態がわかる写真や図面があれば、相談の際にお役立てください。','Tell us what you would like to change, your timing and your budget. Photos or plans of the existing space are helpful if available.']],
  [['現地調査','Site visit'],['現場の寸法を測り、設備の状態や搬入経路を確認します。マンションの場合は管理規約も確認します。','We measure the space, check the utilities and look at access for deliveries. For apartments, we also review building rules.']],
  [['プランとお見積もり','Design and estimate'],['仕上げ材や設備を選び、工事の範囲と費用を項目ごとに整理します。優先順位に合わせてプランを調整します。','We review materials and fixtures, itemise the scope and cost, and adjust the plan to your priorities.']],
  [['ご契約・工事の準備','Agreement and preparation'],['工事内容、費用、日程をご確認いただき、ご契約後に資材や職人の手配を進めます。','Once you agree on scope, cost and the schedule, we finalise the contract and coordinate materials and trades.']],
  [['施工・仕上がりの確認','Construction and inspection'],['工事箇所の周囲を保護してから作業に入ります。完了後は、仕上がりと設備の動作を一緒に確認します。','We protect adjacent areas during construction. At completion, we walk through the finishes and test the fixtures with you.']],
  [['お引き渡し','Handover'],['設備の使い方や、床・壁などのお手入れ方法をご説明して、お引き渡しとなります。','At handover we explain how to use the new equipment and care for your surfaces and finishes.']]
];
const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const languages = ['ja','en'];
let lang = 0;
const local = values => values[lang];
const state = {open:false,sector:0,region:-1,page:0,expanded:false};
const pageSize = 12;
let selectedService = 0;
const detail = $('#detail'), inquiry = $('#inquiry');
const nav = $('#navigation'), menuButton = $('.hamburger');
const closeMenu = () => {nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')};
menuButton.onclick = () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(opened));
  if (opened) nav.querySelector('a').focus({preventScroll:true});
};
document.addEventListener('click',e=>{
  if (!e.target.closest('.hamburger') && (!nav.contains(e.target) || e.target.closest('a'))) closeMenu();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();menuButton.focus()}
});
document.addEventListener('focusin', e=>{if(!e.target.closest('header'))closeMenu()});
window.matchMedia('(max-width:1050px)').addEventListener('change',closeMenu);
const navigationLinks = all('#navigation a');
const sections = navigationLinks.map(a=>$(a.getAttribute('href')));
function markSection(){
  const boundary = $('header').offsetHeight+Math.min(innerHeight*.21,140);
  let current = sections.findIndex(el=>el.getBoundingClientRect().top<=boundary && el.getBoundingClientRect().bottom>boundary);
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)current=sections.length-1;
  navigationLinks.forEach((a,i)=>{
    if(i===current)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',markSection,{passive:true});
window.addEventListener('resize',markSection);

let slide = 0;
const photoNames=['Kitchen & Dining','Living Room','Bath & Vanity'];
const photos=all('#gallery img'), photoControls=all('.photo-buttons button');
function showPhoto(index){
  slide=(index+photos.length)%photos.length;
  photos.forEach((img,i)=>{
    img.classList.toggle('current',i===slide);
    img.setAttribute('aria-hidden',String(i!==slide));
    photoControls[i].setAttribute('aria-pressed',String(i===slide));
  });
  $('.photo-title').textContent=photoNames[slide];
  $('.photo-index').textContent=String(slide+1).padStart(2,'0');
}
photoControls.forEach((btn,i)=>{btn.onclick=()=>showPhoto(i)});
$('.photo-buttons').onkeydown=e=>{
  if (['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();
    showPhoto(slide+(e.key==='ArrowRight'?1:-1));
    photoControls[slide].focus({preventScroll:true});
  }
};
let startTouch;
$('#gallery').addEventListener('touchstart',event=>{startTouch=event.touches[0]}, {passive:true});
$('#gallery').addEventListener('touchend',event=>{
  if(!startTouch || event.touches.length)return;
  const end=event.changedTouches[0], dx=end.clientX-startTouch.clientX;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(end.clientY-startTouch.clientY)*1.6)showPhoto(slide+(dx<0?1:-1));
  startTouch=null;
},{passive:true});
function showDialog(node){
  node.showModal();
  node.scrollTop=0;
}
all('dialog').forEach(modal=>{
  modal.querySelector('[data-close]').onclick=()=>modal.close();
  modal.addEventListener('click',e=>{
    if(e.target!==modal)return;
    const rect=modal.getBoundingClientRect();
    if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom)modal.close();
  });
});
function renderServices(){
  $('#services').replaceChildren(...serviceData.slice(0,6).map((item,i)=>{
    const btn=document.createElement('button');
    btn.className='service';
    btn.setAttribute('aria-haspopup','dialog');
    btn.innerHTML='<span class="service-photo"><img src="images/'+item.image+'.webp" width="508" height="508" loading="lazy" alt=""></span><span class="service-name">'+local(item.name)+icon('plus')+'</span><span class="service-en" lang="en">'+item.name[1]+'</span>';
    btn.onclick=()=>openService(i);
    return btn;
  }));
}
function openService(i){
  const item=serviceData[i];selectedService=i;
  $('#detail-img').src='images/'+item.image+'.webp';
  $('#detail-name').textContent=local(item.name);
  $('#detail-en').textContent=item.name[1].toUpperCase();
  $('#detail-info').textContent=local(item.text);
  $('#detail-list').replaceChildren(...item.options.map(values=>{
    const li=document.createElement('li');li.textContent=local(values);return li;
  }));
  showDialog(detail);
}
$('#whole-home').onclick=()=>openService(6);
function renderSteps(){
  const opened=all('#steps details').map(item=>item.open);
  $('#steps').replaceChildren(...stages.map(([title,body],i)=>{
    const step=document.createElement('details');
    step.open=opened[i]??i===0;
    step.innerHTML='<summary><small>'+String(i+1).padStart(2,'0')+'</small>'+local(title)+icon('plus')+'</summary><p>'+local(body)+'</p>';
    return step;
  }));
}

const searchBox=$('#find'), selectRegion=$('#pref'), reset=$('#reset');
function normalize(value){
  return value.normalize('NFKC').toLowerCase().replace(/[\s・.,、\-‐‐–—]/gu,'').replace(/[ァ-ヶ]/g, c=>String.fromCharCode(c.charCodeAt(0)-96));
}
const searchable = projects.map(p=>normalize([...p.name,...p.place,...sectors[p.sector]].join(' ')));
function matchingRecords(){
  const terms=searchBox.value.trim().split(/\s+/).map(normalize).filter(Boolean);
  return projects.filter((p,i)=>(!state.sector || p.sector===state.sector)
    &&(state.region<0 || p.region===state.region)
    &&terms.every(term=>searchable[i].includes(term)));
}
function renderFilters(){
  $('#filters').replaceChildren(...sectors.map((label,i)=>{
    const button=document.createElement('button');
    const count=projects.filter(p=>!i||p.sector===i).length;
    button.type='button';
    button.id='sector-tab-'+i;
    button.setAttribute('aria-controls','project-panel');
    button.setAttribute('aria-label',local([label[0]+' '+count+'件',label[1]+', '+count+' listings']));
    button.innerHTML=icon('sector'+i)+'<span>'+local(label)+'</span><span class="amount">'+count+'</span><i class="disclosure" aria-hidden="true"></i>';
    button.onclick=()=>toggleSector(i);
    return button;
  }));
  selectRegion.replaceChildren(new Option(local(['すべての都道府県','All prefectures']),'-1'),...prefectures.map((name,index)=>new Option(local(name),String(index))));
  selectRegion.value=String(state.region);
}
const projectPanel=$('#project-panel');
const projectTabs=$('#filters');
const worksToggle=$('#works-toggle');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let foldAnimation=null;
function reflectOpenState(){
  worksToggle.setAttribute('aria-expanded',String(state.open));
  all('#filters button').forEach((button,i)=>{
    button.setAttribute('aria-expanded',String(state.open && i===state.sector));
  });
  projectPanel.setAttribute('aria-labelledby',state.open?'sector-tab-'+state.sector:'works-toggle');
  projectPanel.inert=!state.open;
}
function setPanelOpen(next,animate=true){
  if(next===state.open)return;
  const fromHeight=projectPanel.getBoundingClientRect().height;
  foldAnimation?.cancel();
  state.open=next;
  if(next)projectPanel.hidden=false;
  reflectOpenState();
  if(next)showResults();
  const finish=()=>{
    foldAnimation=null;
    projectPanel.hidden=!next;
    projectPanel.classList.remove('folding');
    if(!next)$('#records').replaceChildren();
    markSection();
  };
  if(!animate || reduceMotion.matches || !projectPanel.animate){finish();return}
  projectPanel.classList.add('folding');
  foldAnimation=projectPanel.animate(
    [{height:fromHeight+'px',opacity:next?0.25:1},{height:(next?projectPanel.scrollHeight:0)+'px',opacity:next?1:0.15}],
    {duration:next?390:270,easing:'cubic-bezier(.25,.7,.2,1)'}
  );
  foldAnimation.onfinish=finish;
}
function toggleSector(index){
  if(state.open && index===state.sector){setPanelOpen(false);return}
  if(!state.open){
    searchBox.value='';
    selectRegion.value='-1';
    state.region=-1;
  }
  state.sector=index;
  state.page=0;
  state.expanded=false;
  if(state.open)showResults();else setPanelOpen(true);
  const tabs=projectTabs.getBoundingClientRect();
  if(tabs.bottom>innerHeight-215 || tabs.top<$('header').offsetHeight){
    projectTabs.scrollIntoView({block:'start'});
  }
}
worksToggle.onclick=()=>state.open?setPanelOpen(false):toggleSector(0);
function returnToTabs(){
  const selected=$('#sector-tab-'+state.sector);
  selected.focus({preventScroll:true});
  setPanelOpen(false,false);
  projectTabs.scrollIntoView({block:'start',behavior:'instant'});
}
$('#hide-projects').onclick=returnToTabs;
projectPanel.addEventListener('keydown',event=>{
  if(event.key==='Escape' && !(event.target===searchBox && searchBox.value))returnToTabs();
});
// The project links are explicit requests to see the list. Loading a URL alone keeps it folded.
all('a[href="#works"]').forEach(link=>link.addEventListener('click',event=>{
  if(event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  if(!state.open){
    resetFilters();
    setPanelOpen(true,false);
  }
}));
function fillTable(entries){
  const fragment=document.createDocumentFragment();
  entries.forEach(p=>{
    const tr=document.createElement('tr');
    [local(sectors[p.sector]),local(p.name),local(p.place)].forEach(text=>{
      const td=document.createElement('td');
      td.textContent=text;tr.append(td);
    });
    fragment.append(tr);
  });
  $('#records').replaceChildren(fragment);
}
function showPageTop(){
  const anchor=$('#table-anchor');
  anchor.focus({preventScroll:true});
  anchor.scrollIntoView({block:'start'});
}
function showResults(forPrint=false){
  reflectOpenState();
  if(!state.open && !forPrint){
    $('#records').replaceChildren();
    return;
  }
  const results=matchingRecords();
  const total=results.length;
  const pageCount=Math.ceil(total/pageSize);
  const expanded=state.expanded||forPrint;
  const start=expanded?0:state.page*pageSize;
  const end=expanded?total:Math.min(start+pageSize,total);
  const isFiltered=state.sector!==0||state.region!==-1||!!searchBox.value.trim();
  reset.hidden=!isFiltered;
  const range=total&&total!==end-start?(start+1)+'–'+end:'';
  $('#summary').innerHTML=lang?
    (range?range+' of ':'')+'<strong>'+total+'</strong> '+(total===1?'listing':'listings') :
    (range?range+' 件 ／ ':'全 ')+'<strong>'+total+'</strong> 件';
  fillTable(results.slice(start,end));
  $('#no-results').hidden=total!==0;
  const pages=$('#pages'),expand=$('#expand');
  pages.replaceChildren();
  $('.pager-line').hidden=pageCount<2;
  pages.hidden=expanded;
  if(!expanded && pageCount>1){
    for(let i=0;i<pageCount;i++){
      const page=document.createElement('button');
      page.type='button';page.textContent=String(i+1);
      page.setAttribute('aria-label',local([String(i+1)+'ページ目','Page '+(i+1)]));
      if(state.page===i)page.setAttribute('aria-current','page');
      page.onclick=()=>{state.page=i;showResults();showPageTop()};
      pages.append(page);
    }
  }
  expand.textContent=state.expanded?local(['ページ表示に戻す','Show pages']):local(['全'+total+'件を表示','Show all '+total]);
  expand.style.gridColumn=state.expanded?'2':'';
}
function updateResults(){state.page=0;state.expanded=false;showResults()}
function resetFilters(){
  searchBox.value='';selectRegion.value='-1';
  state.sector=0;state.region=-1;updateResults();
}
reset.onclick=resetFilters;
$('#clear-all').onclick=()=>{resetFilters();searchBox.focus({preventScroll:true})};
searchBox.addEventListener('input',updateResults);
selectRegion.onchange=()=>{state.region=Number(selectRegion.value);updateResults()};
$('#expand').onclick=()=>{state.expanded=!state.expanded;state.page=0;showResults();showPageTop()};
window.addEventListener('beforeprint',()=>showResults(true));
window.addEventListener('afterprint',()=>showResults());

const topic=$('#kind'), requestText=$('#request'), draftStatus=$('#form-status'), copyFallback=$('#fallback-copy');
const draftOptions=[...serviceData.map(s=>s.name),['店舗・施設の工事','Commercial or public building'],['その他・相談して決めたい','Other / undecided']];
function populateTopics(){
  const previous=topic.value;
  topic.replaceChildren(...draftOptions.map((name,i)=>new Option(local(name),String(i))));
  topic.value=previous||'8';
}
function clearCopyNotice(){draftStatus.textContent='';copyFallback.hidden=true;copyFallback.value=''}
function openInquiry(index){
  if(index!==undefined)topic.value=String(index);
  clearCopyNotice();showDialog(inquiry);
}
$('#ask-service').onclick=()=>{detail.close();openInquiry(selectedService)};
$('#open-contact').onclick=()=>openInquiry();
$('#inquiry-form').addEventListener('input',()=>{clearCopyNotice();requestText.setCustomValidity('')});
$('#inquiry-form').onsubmit=async event=>{
  event.preventDefault();
  const description=requestText.value.trim();
  if(!description){
    requestText.setCustomValidity(local(['ご希望の内容を入力してください。','Please describe your project.']));
    requestText.reportValidity();return;
  }
  const locationText=$('#address').value.trim();
  const subject=local(draftOptions[Number(topic.value)]);
  const body=lang?
    ['Dear Art House TieZ,','','I would like to discuss a renovation.','Project type – '+subject,locationText?'Location – '+locationText:null,'',description]:
    ['Art House TieZ ご担当者様','','以下の内容について相談を希望します。','【ご相談の種類】'+subject,locationText?'【工事場所】'+locationText:null,'【ご希望・お困りごと】',description];
  const draft=body.filter(line=>line!==null).join('\n');
  try{
    await navigator.clipboard.writeText(draft);
    draftStatus.textContent=local(['下書きをコピーしました。メールやメモに貼り付けてお使いください。','Draft copied. Paste it into your email or notes.']);
  }catch{
    copyFallback.hidden=false;copyFallback.value=draft;copyFallback.focus();copyFallback.select();
    draftStatus.textContent=local(['下の文章を選択してコピーしてください。','Select and copy the text below.']);
  }
};
const translated=all('[data-en]').map(node=>[node,[node.innerHTML,node.dataset.en]]);
const translatedAttrs=['aria','alt','placeholder'].flatMap(key=>{
  const attribute=key==='aria'?'aria-label':key;
  return all('[data-'+key+']').map(node=>[node,attribute,[node.getAttribute(attribute),node.dataset[key]]]);
});
const initialTitle=document.title;
function switchLanguage(index){
  const ensurePosition=sections.find(el=>el.getBoundingClientRect().top<innerHeight*.38&&el.getBoundingClientRect().bottom>0);
  const initialTop=ensurePosition?.getBoundingClientRect().top;
  lang=index;document.documentElement.lang=languages[lang];
  document.title=local([initialTitle,'Art House TieZ | Architecture, renovation and projects']);
  translated.forEach(([node,values])=>{node.innerHTML=local(values)});
  translatedAttrs.forEach(([node,attr,values])=>node.setAttribute(attr,local(values)));
  all('[data-lang]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.lang===languages[lang])));
  requestText.setCustomValidity('');
  renderServices();renderFilters();showResults();renderSteps();populateTopics();
  if(ensurePosition)window.scrollBy({top:ensurePosition.getBoundingClientRect().top-initialTop,behavior:'instant'});
  markSection();
}
all('[data-lang]').forEach((btn,i)=>{btn.onclick=()=>{closeMenu();switchLanguage(i)}});
switchLanguage(0);
