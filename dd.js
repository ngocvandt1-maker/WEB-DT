/* ĐỦ ĐẦY · hành vi dùng chung cho 2 trang (header, menu điện thoại, đăng nhập demo, toast, hiệu ứng) */
const vnd = n => (Math.round(n/1000)*1000).toLocaleString('vi-VN')+'đ';
const $ = (s,r=document) => r.querySelector(s), $$ = (s,r=document) => [...r.querySelectorAll(s)];
function press(group,btn){group.forEach(b=>b.setAttribute('aria-pressed',b===btn?'true':'false'))}

/* toast */
let toastT;
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.append(t)}
  t.textContent=msg;t.hidden=false;t.style.animation='none';t.offsetHeight;t.style.animation='';clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2800)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-toast]');if(b){e.preventDefault();toast(b.dataset.toast)}});

/* 2 trang nằm ở 2 nơi (GitHub Pages / Vercel): trên mạng, đổi link tương đối sang địa chỉ thật của trang kia.
   Chạy ở máy (localhost, file://) thì giữ nguyên link tương đối. */
const SITE={'trang-chu-mau.html':'https://ngocvandt1-maker.github.io/WEB-DD/trang-chu-mau.html','dich-vu.html':'https://ngocvandt1-maker.github.io/WEB-DD/dich-vu.html','dich-vu-tiec.html':'https://dtweb-ochre.vercel.app/dich-vu-tiec.html'};
(function crossLinks(){
  const h=location.hostname;if(!h||h==='localhost'||h.startsWith('127.')||h.endsWith('.localhost'))return;
  const here=location.pathname.split('/').pop()||'index.html';
  $$('a[href]').forEach(a=>{const raw=a.getAttribute('href'),file=raw.split(/[?#]/)[0];
    if(SITE[file]&&file!==here)a.href=SITE[file]+raw.slice(file.length)});
})();

/* header đổ bóng khi cuộn */
const topBar=$('header.top');
const onScroll=()=>topBar&&topBar.classList.toggle('scrolled',scrollY>8);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* menu điện thoại */
const drawer=$('#drawer');
function setDrawer(open){if(!drawer)return;drawer.classList.toggle('open',open);document.body.style.overflow=open?'hidden':'';$('#menuBtn')?.setAttribute('aria-expanded',open)}
$('#menuBtn')?.addEventListener('click',()=>setDrawer(true));
drawer?.addEventListener('click',e=>{if(e.target.closest('.scrim,.close,a,[data-login]'))setDrawer(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setDrawer(false)});

/* đăng nhập / đăng ký bằng số điện thoại (demo, chưa nối backend) */
(function login(){
  const d=document.createElement('dialog');d.className='dlg';d.id='loginDlg';d.setAttribute('aria-labelledby','loginT');
  d.innerHTML=`<button class="x" aria-label="Đóng" data-close>×</button><form class="in" method="dialog" id="loginForm" novalidate>
    <div class="lhead" aria-hidden="true"></div><span class="eyebrow">Tài khoản</span><h3 id="loginT">Đăng nhập hoặc đăng ký</h3>
    <p class="muted" style="font-size:.9rem">Chỉ cần số điện thoại. Lần đầu dùng, tài khoản được tạo tự động.</p>
    <div class="field" id="phoneF"><label for="loginPhone">Số điện thoại</label><input class="input" id="loginPhone" inputmode="tel" autocomplete="tel" placeholder="VD: 09xx xxx xxx"></div>
    <div class="field" id="otpF" hidden><label for="loginOtp">Mã xác nhận gửi qua Zalo/SMS</label><input class="input" id="loginOtp" inputmode="numeric" maxlength="6" placeholder="6 số"><span class="hint">Bản mẫu: nhập 6 số bất kỳ.</span></div>
    <button class="btn olive block" id="loginGo" type="submit">Nhận mã xác nhận</button>
    <p class="hint muted" style="font-size:.76rem">Bản mẫu giao diện, chưa gửi mã thật. Sẵn sàng nối API xác thực.</p></form>`;
  document.body.append(d);
  let step=1;
  const open=()=>{step=1;$('#otpF',d).hidden=true;$('#loginGo',d).textContent='Nhận mã xác nhận';d.showModal();$('#loginPhone',d).focus()};
  document.addEventListener('click',e=>{if(e.target.closest('[data-login]')){e.preventDefault();open()}});
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
  $('#loginForm',d).addEventListener('submit',e=>{e.preventDefault();
    const p=$('#loginPhone',d),ok=/^0\d{9}$/.test(p.value.replace(/\s/g,''));
    if(step===1){p.setAttribute('aria-invalid',!ok);if(!ok)return toast('Số điện thoại gồm 10 số, bắt đầu bằng 0');
      step=2;$('#otpF',d).hidden=false;$('#loginGo',d).textContent='Đăng nhập';$('#loginOtp',d).focus();return}
    const o=$('#loginOtp',d);if(!/^\d{6}$/.test(o.value)){o.setAttribute('aria-invalid',true);return toast('Mã gồm 6 số')}
    d.close();toast('Đã đăng nhập (bản mẫu)')});
})();

/* hiệu ứng hiện dần khi cuộn tới */
(function reveal(){
  const els=$$('.rv');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
})();
