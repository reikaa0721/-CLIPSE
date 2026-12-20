const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const slides = [
  ['MINUIT','Eau de Parfum','浓香水','Desire has a scent.','欲望，亦有气息。'],
  ['ROSE','At the heart','中调','A touch of velvet.','丝绒轻触。','Explore the notes','探索香调','#notes'],
  ['GLASS','The flacon','瓶身设计','Light, held in red.','光，凝于绯红。','Discover the design','探索设计','#flacon']
]
const music=$('audio'), video=$('video'), screenDialog=$('#screen'), menu=$('#navigation')
let cn=false, sound=false, slide=0
function show(n) {
  slide=(n+slides.length)%slides.length
  const s=slides[slide], link=$('.discover')
  all('.scene img').forEach((img,i)=>{img.classList.toggle('show',i===slide);img.setAttribute('aria-hidden',i!==slide)})
  $('.copy h1').textContent=s[0]
  $('.copy .label').textContent=s[cn?2:1]
  $('.copy .motto').textContent=s[cn?4:3]
  $('.copy .watch').hidden=slide!==0
  link.hidden=slide===0
  if(slide){link.textContent=s[cn?6:5];link.href=s[7]}
  $('.meter span').textContent='0'+(slide+1)
  $('.meter i').style.transform='translateX('+slide*100+'%)'
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('.copy').animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0'}],{duration:550})
}
$('#next').onclick=()=>show(slide+1)
$('#prev').onclick=()=>show(slide-1)
let x=0
$('#home').ontouchstart=e=>x=e.touches[0].clientX
$('#home').ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>75)show(slide-Math.sign(dx))}
document.onkeydown=e=>{
  if($('dialog[open]')||scrollY>innerHeight/2)return
  if(e.key==='ArrowLeft')show(slide-1)
  if(e.key==='ArrowRight')show(slide+1)
}
function note(index) {
  all('#notes-list button').forEach((b,i)=>{
    b.setAttribute('aria-expanded',i===index)
    b.nextElementSibling.hidden=i!==index
    all('.images img')[i].classList.toggle('show',i===index)
  })
}
all('#notes-list button').forEach((btn,i)=>btn.onclick=()=>{if(btn.getAttribute('aria-expanded')==='true'){btn.setAttribute('aria-expanded',false);btn.nextElementSibling.hidden=true}else note(i)})
$('.discover').onclick=()=>{if(slide===1)note(1)}
function audioLabel(){
  $('#sound').setAttribute('aria-pressed',sound)
  $('#sound span').textContent=cn?(sound?'声音开':'声音关'):(sound?'Sound on':'Sound off')
}
function playScore(){
  music.volume=.58
  music.play().catch(()=>{sound=false;audioLabel()})
}
$('#sound').onclick=()=>{
  sound=!sound
  if(sound)playScore()
  else music.pause()
  audioLabel()
}
$('#menu').onclick=()=>menu.showModal()
all('nav a').forEach(link=>link.onclick=()=>{menu.close();if(link.hash==='#home')show(0)})
all('.close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close())
all('.watch,nav button').forEach(btn=>btn.onclick=()=>{
  menu.close()
  music.pause()
  screenDialog.showModal()
  video.textTracks[0].mode=cn?'showing':'disabled'
  video.play().catch(()=>{})
})
screenDialog.onclose=()=>{video.pause();if(sound)playScore()}
all('[data-cn]').forEach(el=>el.dataset.en=el.textContent)
$('#lang').onclick=()=>{
  cn=!cn
  document.documentElement.lang=cn?'zh':'en'
  $('#lang').textContent=cn?'EN':'中文'
  all('[data-cn]').forEach(el=>el.textContent=el.dataset[cn?'cn':'en'])
  audioLabel()
  show(slide)
}
