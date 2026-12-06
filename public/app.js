const $ = (s,root=document) => root.querySelector(s);
const $$ = (s,root=document) => [...root.querySelectorAll(s)];
const ASSET = (p,n) => `assets/${p}-${n}.webp`;
const img = (src,alt,cls='',eager=false) => `<img src="${src}" alt="${alt}" class="${cls}" loading="${eager?'eager':'lazy'}" decoding="async">`;
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAV=[['/','Trang chủ'],['/lang-nghe','Làng nghề'],['/hanh-trinh','Hành trình'],['/nguoi-tho','Người thợ'],['/thu-anh','Hình ảnh']];
const stages=[
 {slug:'to-tam',title:'Sợi tơ tằm',short:'Sợi tơ',accent:'tằm',image:ASSET('journey','imgLgh067571'),detail:ASSET('gallery','imgLgh0689411'),desc:'Bó tơ còn mềm, buông theo vai người thợ. Từng sợi được gỡ và sắp cho ngay hàng trước khi lên khung.',heading:'Khởi đầu từ một sợi tơ.',body:'Trước khi mang sắc đen, lãnh Mỹ A bắt đầu từ tơ tằm sáng màu. Từng sợi được chuẩn bị, sắp đều và đưa lên khung. Sự cẩn trọng từ những thao tác đầu tiên là nền tảng để dệt nên một mặt lụa liền mạch.',note:'Tơ tằm · Chất liệu khởi đầu'},
 {slug:'det-lua',title:'Dệt thành lụa',short:'Dệt thành',accent:'lụa',image:ASSET('journey','imgMoiedit2'),detail:ASSET('village','imgCnBanTayNgiThChnhSiT'),desc:'Một chiều sợi căng trên khung. Một chiều theo con thoi đi ngang. Mặt lụa dài thêm sau mỗi lượt dệt.',heading:'Từng nhịp thoi, từng hàng sợi.',body:'Trong xưởng, tiếng khung dệt nối tiếp nhau. Người thợ theo dõi độ căng của sợi, dừng lại để chỉnh một chỗ lệch rồi tiếp tục đưa thoi. Tấm lụa được hình thành qua nhịp lao động đều đặn và sự quan sát của đôi tay làm nghề.',note:'Khung dệt · Nhịp thoi thủ công'},
 {slug:'mac-nua',title:'Sắc từ mặc nưa',short:'Sắc từ',accent:'mặc nưa',image:ASSET('journey','imgLgh079623'),detail:ASSET('home','imgLgh079441'),desc:'Từ những giỏ trái nhỏ, người thợ xay và lọc lấy nước nhuộm. Sắc đen của lãnh bắt đầu từ đây.',heading:'Một sắc đen từ thiên nhiên.',body:'Trái mặc nưa được giã, xay rồi lọc lấy dịch nhuộm. Từ những giỏ trái nhỏ, người thợ chuẩn bị nguồn sắc cho lụa. Màu đen không xuất hiện trọn vẹn sau một lần nhúng: nó được bồi đắp qua từng lượt nhuộm và phơi.',note:'Mặc nưa · Nguồn sắc tự nhiên'},
 {slug:'nhuom-phoi',title:'Nhuộm và phơi',short:'Nhuộm',accent:'và phơi',image:ASSET('journey','imgLgh074741'),detail:ASSET('home','imgLgh074091'),desc:'Nhúng lụa vào máng, đảo đều rồi mang ra sân. Giữa máng nhuộm và khoảng nắng, tấm lụa sẫm màu dần.',heading:'Theo nắng mà giữ sắc.',body:'Từ máng nhuộm ra bãi phơi, người thợ nâng những dải lụa ướt, trải lên cỏ và theo dõi độ khô. Nắng, gió và kinh nghiệm quyết định lúc thu vải về. Chu trình nhuộm rồi phơi được lặp lại để sắc đen thấm dần vào từng thớ tơ.',note:'Nhuộm · Phơi · Lặp lại'},
 {slug:'thanh-pham',title:'Tấm lãnh thành hình',short:'Tấm lãnh',accent:'thành hình',image:ASSET('journey','imgLgh064231'),detail:ASSET('village','imgLgh065141'),desc:'Sắc đen đã ngấm vào tơ. Chỉ một nếp gợn trên mặt lãnh cũng đủ giữ lại một vệt sáng.',heading:'Đen sâu. Óng một vệt sáng.',body:'Trên mặt lãnh, sắc đen hiện thành nhiều sắc độ. Đỉnh nếp vải giữ một vệt sáng mảnh, giữa hai nếp gấp lại là màu đen sâu. Từ sợi tơ ban đầu đến tấm lãnh hoàn thiện là dấu ấn của chất liệu, thời tiết và người thợ Tân Châu.',note:'Lãnh Mỹ A · Tân Châu, An Giang'}
];
const gallery=[
 ['imgImg86491','Bên khung dệt','Dệt'],['imgLgh079624','Những giỏ mặc nưa','Nhuộm'],['imgLgh065142','Nếp lãnh trên cỏ','Phơi'],['imgLgh076062','Nhuộm','Nhuộm'],['imgLgh075482','Bãi phơi','Phơi'],['imgLgh073632','Người thợ bên tấm lãnh','Phơi'],['imgLgh0794411','Mặc nưa trong lòng tay','Nhuộm'],['imgLgh067571','Bó tơ trên vai','Dệt'],['imgLgh064921','Cận nét đan nan rổ','Nhuộm'],['imgLgh071322','Bánh đà khung dệt','Dệt'],['imgLgh074092','Trải lụa giữa bãi phơi','Phơi'],['imgLgh064581','Mặc nưa','Nhuộm'],['imgLgh074422','Nhuộm','Nhuộm'],['imgLgh080172','Thu vải trên bãi phơi','Phơi'],['imgLgh068251','Bên khung dệt','Dệt'],['imgLgh066692','Đôi tay trong bể nhuộm','Nhuộm'],['imgLgh069263','Con thoi trong tay người thợ','Dệt'],['imgLgh063562','Phút nghỉ của người thợ','Nhuộm'],['imgLgh0689411','Những ống tơ','Dệt'],['imgLgh064252','Đưa lụa ra phơi','Phơi'],['imgLgh062202','Sắc đen giữa mầm xanh','Phơi']
].map(([asset,title,category],id)=>({src:ASSET('gallery',asset),title,category,id}));
const link = (href,text,cls='text-link') => `<a class="${cls}" href="#${href}">${text}<span class="link-line" aria-hidden="true"></span></a>`;
const eye = t=>`<p class="eyebrow">${t}</p>`;
const motif = '<div class="thread-motif" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>';
const figure=(src,alt,cls='')=>`<figure class="image-frame reveal ${cls}">${img(src,alt)}<figcaption>${alt}</figcaption></figure>`;
function footer(){return window.SAC_LAYOUTS.footer();}

function home(){return window.SAC_LAYOUTS.home();}

function pageHero({label,title,desc,image,cls=''}){return `<section class="hero page-hero ${cls}"><div class="hero-media">${img(image,desc,'parallax-img',true)}</div><div class="hero-shade"></div><div class="wrap page-hero-copy">${eye(label)}<h1>${title}</h1><p>${desc}</p></div><div class="hero-bottom wrap"><span class="scroll-cue"><span></span>Khám phá câu chuyện</span><span class="page-location">TÂN CHÂU · AN GIANG</span></div></section>`;}
function village(){return window.SAC_LAYOUTS.village();}

function journey(){return window.SAC_LAYOUTS.journey();}

function stagePage(slug){return window.SAC_LAYOUTS.stagePage(slug);}

function artisans(){return window.SAC_LAYOUTS.artisans();}

let galleryFilter='Tất cả';
function galleryCards(filter){return window.SAC_LAYOUTS.galleryCards(filter);}

function galleryPage(){return window.SAC_LAYOUTS.galleryPage();}

function notFound(){return `<section class="cream error-page wrap"><h1>Trang chưa có.</h1><p>Mời bạn quay lại hành trình Sắc Lãnh.</p>${link('/','Về trang chủ')}</section>`;}

let observer,videoObserver,parallaxNodes=[],animationFrame=0,routeTimer,activeRoute='',lastFocus=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const main=$('#main');
function setupReveal(){observer?.disconnect();observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.07,rootMargin:'0px 0px -25px 0px'});$$('.reveal').forEach((el,i)=>{el.style.setProperty('--delay',`${Math.min(i%3,2)*60}ms`);observer.observe(el);});}
function onScroll(){if(animationFrame)return;animationFrame=requestAnimationFrame(()=>{const y=scrollY;$('#header').classList.toggle('scrolled',y>32);let range=document.documentElement.scrollHeight-innerHeight;$('.scroll-progress').style.transform=`scaleX(${range>0?y/range:0})`;if(!reduced.matches){parallaxNodes.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)el.style.transform=`translate3d(0,${Math.max(-45,Math.min(45,(r.top+r.height/2-innerHeight/2)*-.065))}px,0) scale(1.1)`;});const hero=$('.home-hero .hero-content');if(hero&&y<innerHeight){hero.style.transform=`translateY(${y*.14}px)`;hero.style.opacity=Math.max(0,1-y/innerHeight*.85);}}animationFrame=0;});}
addEventListener('scroll',onScroll,{passive:true});
function route(){const path=(location.hash.slice(1)||'/').replace(/\/$/,'')||'/';activeRoute=path;closeMenu();closeMedia();const isHome=path==='/'||path==='/du-an';document.body.classList.remove('light-page');document.body.classList.toggle('home-route',isHome);videoObserver?.disconnect();const titleMap={'/':'Dệt sắc, giữ lãnh','/du-an':'Về dự án','/lang-nghe':'Làng nghề Tân Châu','/hanh-trinh':'Từ tơ đến lãnh','/nguoi-tho':'Những người giữ nghề','/thu-anh':'Hình ảnh'};document.title='Sắc Lãnh — '+(titleMap[path]||stages.find(s=>path.endsWith(s.slug))?.title||'Khám phá');main.innerHTML=isHome?home():path==='/lang-nghe'?village():path==='/hanh-trinh'?journey():path==='/nguoi-tho'?artisans():path==='/thu-anh'?galleryPage():path.startsWith('/cong-doan/')?stagePage(path.split('/').pop()):notFound();$('#footer').innerHTML=footer();$$('[data-nav]').forEach(a=>{const active=a.dataset.nav===(isHome?'/':path.startsWith('/cong-doan')?'/hanh-trinh':path);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});scrollTo(0,0);setupReveal();parallaxNodes=$$('.parallax-img');if(isHome){renderMembers();const v=$('#hero-video');videoObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)v.pause();else if(!v.dataset.userPaused&&!reduced.matches&&!navigator.connection?.saveData&&!$('#media-dialog').open)v.play().catch(()=>{});});},{threshold:.1});videoObserver.observe(v);if(reduced.matches||navigator.connection?.saveData){v.pause();$('[data-pause]').textContent='Phát video';}else v.play().catch(()=>{$('[data-pause]').textContent='Phát video';});}if(path==='/du-an')setTimeout(()=>$('#du-an')?.scrollIntoView({behavior:'instant'}),80);onScroll();}
function navigate(){route();if(!reduced.matches)main.animate([{opacity:.4},{opacity:1}],{duration:360,easing:'ease-out'});}
window.addEventListener('hashchange',navigate);
function navLinks(mobile=false){return (mobile?'<img class="mobile-nav-pattern" src="assets/home-imgHgfghs2.webp" alt="" aria-hidden="true">':'')+NAV.map(([path,label])=>`<a href="#${path}" data-nav="${path}">${label}</a>`).join('')+(mobile?`<a href="#/du-an" data-nav="/du-an">Về dự án</a><p>DỆT SẮC — GIỮ LÃNH</p>`:'');}
$('.desktop-nav').innerHTML=navLinks();$('#mobile-nav').innerHTML=navLinks(true);
function closeMenu(){const n=$('#mobile-nav');n.classList.remove('open');n.inert=true;$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','Mở menu');document.body.classList.remove('menu-open');}
$('.menu-toggle').addEventListener('click',()=>{const n=$('#mobile-nav');const open=!n.classList.contains('open');n.classList.toggle('open',open);n.inert=!open;$('.menu-toggle').setAttribute('aria-expanded',open);$('.menu-toggle').setAttribute('aria-label',open?'Đóng menu':'Mở menu');document.body.classList.toggle('menu-open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();if(!$('#media-dialog').open||!$('#media-dialog').dataset.gallery)return;if(e.key==='ArrowRight')lightboxMove(1);if(e.key==='ArrowLeft')lightboxMove(-1);});
let currentPhoto=0,filteredPhotos=gallery;
function openMedia(){lastFocus=document.activeElement;$('#media-dialog').showModal();document.body.classList.add('dialog-open');}
function closeMedia(){const d=$('#media-dialog');if(!d.open)return;$('.dialog-content').querySelector('video')?.pause();d.close();$('.dialog-content').innerHTML='';delete d.dataset.gallery;document.body.classList.remove('dialog-open');lastFocus?.focus?.({preventScroll:true});const background=$('#hero-video');if(background&&!background.dataset.userPaused&&!reduced.matches&&!navigator.connection?.saveData)background.play().catch(()=>{});}
function showPhoto(id,opening=true){currentPhoto=id;const g=gallery[id];$('#media-dialog').dataset.gallery='true';$('.dialog-content').innerHTML=`<div class="lightbox-image">${img(g.src,g.title,'',true)}</div><div class="lightbox-bar"><button data-photo-prev aria-label="Ảnh trước">Trước</button><div><p>${g.title}</p><small>${g.category} · Tân Châu, An Giang</small></div><button data-photo-next aria-label="Ảnh tiếp theo">Tiếp</button></div>`;if(opening)openMedia();}
function lightboxMove(dir){const pos=filteredPhotos.findIndex(g=>g.id===currentPhoto);showPhoto(filteredPhotos[(pos+dir+filteredPhotos.length)%filteredPhotos.length].id,false);}
$('#media-dialog').addEventListener('click',e=>{if(e.target===$('#media-dialog')||e.target.closest('.dialog-close'))closeMedia();});$('#media-dialog').addEventListener('cancel',e=>{e.preventDefault();closeMedia();});
document.addEventListener('click',e=>{
 if(e.target.closest('.skip-link')){e.preventDefault();main.focus();main.scrollIntoView({behavior:'instant'});}
 if(e.target.closest('[data-film]')){$('#hero-video')?.pause();delete $('#media-dialog').dataset.gallery;$('.dialog-content').innerHTML='<video controls autoplay playsinline preload="metadata" ><source src="assets/sac-lanh-tvc.mp4" type="video/mp4"></video><p class="film-caption">SẮC LÃNH · DỆT SẮC, GIỮ LÃNH</p>';openMedia();}
 const photo=e.target.closest('[data-lightbox]');if(photo){filteredPhotos=activeRoute==='/thu-anh'?$$('.gallery-card').map(el=>gallery[+el.dataset.lightbox]):gallery;showPhoto(+photo.dataset.lightbox);}
 if(e.target.closest('[data-photo-prev]'))lightboxMove(-1);if(e.target.closest('[data-photo-next]'))lightboxMove(1);
 const filter=e.target.closest('[data-filter]');if(filter){galleryFilter=filter.dataset.filter;$$('[data-filter]').forEach(b=>{b.classList.toggle('selected',b===filter);b.setAttribute('aria-pressed',b===filter);});$('#gallery-grid').innerHTML=galleryCards(galleryFilter);$('#gallery-count').textContent=gallery.filter(g=>galleryFilter==='Tất cả'||g.category===galleryFilter).length+' khung hình';setupReveal();}
 if(e.target.closest('[data-top]'))scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
 if(e.target.closest('[data-sound]')){const v=$('#hero-video'),button=e.target.closest('[data-sound]');v.muted=!v.muted;button.textContent=v.muted?'Bật âm thanh':'Tắt âm thanh';button.setAttribute('aria-label',v.muted?'Bật âm thanh video':'Tắt âm thanh video');button.setAttribute('aria-pressed',String(!v.muted));}
 if(e.target.closest('[data-pause]')){const v=$('#hero-video');if(v.paused){delete v.dataset.userPaused;v.play().then(()=>{e.target.textContent='Tạm dừng';e.target.setAttribute('aria-label','Tạm dừng video nền');}).catch(()=>{});}else{v.dataset.userPaused='true';v.pause();e.target.textContent='Phát video';e.target.setAttribute('aria-label','Phát video nền');}}
});
document.addEventListener('pointerover',e=>{const row=e.target.closest('[data-stage]');if(row)previewStage(+row.dataset.stage);});document.addEventListener('focusin',e=>{const row=e.target.closest('[data-stage]');if(row)previewStage(+row.dataset.stage);});
function previewStage(i){$$('.stage-row').forEach((r,j)=>r.classList.toggle('active',i===j));$$('.stage-image').forEach((r,j)=>r.classList.toggle('active',i===j));$('#stage-caption').textContent=stages[i].note;}
function renderMembers(){
 const grid=$('#team-grid');
 if(!grid)return;
 grid.innerHTML=window.SAC_LANH_TEAM.members.map((member,index)=>`<article class="member member-card no-photo ${index===1?'member-leader':''}"><div class="member-info"><div class="member-topline">${index===1?'<span class="leader-label">LEADER</span>':'<span class="member-overline">SẮC LÃNH</span>'}</div><h3>${esc(member.name)}</h3><p class="member-role">${esc(member.role)}</p><p class="member-id"><span>MSSV</span> ${esc(member.studentId)}</p></div></article>`).join('');
}
route();
