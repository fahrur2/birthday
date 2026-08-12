// Ubah PIN di sini. Format DDMMYY.
// Contoh: 13 Agustus 2006 = 130806
const CORRECT_PIN = "130806";

let pin = "";
const dots = document.querySelectorAll(".pin-dots i");
const error = document.getElementById("pinError");

function updatePin(){
  dots.forEach((d,i)=>d.classList.toggle("filled",i<pin.length));
}
function unlock(){
  if(pin === CORRECT_PIN){
    error.textContent="";
    go("coverPage");
    pin="";
    updatePin();
  }else{
    error.textContent="Hmm... tanggalnya belum tepat 👀";
    document.querySelector(".pin-card").animate(
      [{transform:"translateX(0)"},{transform:"translateX(-8px)"},{transform:"translateX(8px)"},{transform:"translateX(0)"}],
      {duration:300}
    );
    setTimeout(()=>{pin="";updatePin()},400);
  }
}
document.querySelectorAll(".keypad button").forEach(b=>{
  b.addEventListener("click",()=>{
    const key=b.dataset.key;
    if(key==="clear"){pin=pin.slice(0,-1);updatePin();return}
    if(key==="go"){if(pin.length===6)unlock();return}
    if(!/^\d$/.test(key)||pin.length>=6)return;
    pin+=key;updatePin();
    if(pin.length===6)setTimeout(unlock,160);
  });
});

let current=document.querySelector(".page.active");
function go(id){
  const next=document.getElementById(id);
  if(!next||next===current)return;
  current.classList.remove("active");
  next.classList.add("active");
  current=next;
  sprinkle();
}
document.querySelectorAll("[data-next]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.next)));

function sprinkle(){
  const box=document.getElementById("hearts");
  for(let i=0;i<8;i++){
    const h=document.createElement("span");
    h.className="float-heart";
    h.textContent=["♡","✦","♥","✧"][Math.floor(Math.random()*4)];
    h.style.left=(10+Math.random()*80)+"%";
    h.style.bottom=(-10-Math.random()*15)+"px";
    h.style.animationDelay=(Math.random()*1.5)+"s";
    box.appendChild(h);
    setTimeout(()=>h.remove(),4500);
  }
}

// Photos
const lightbox=document.getElementById("lightbox");
const lightImg=document.getElementById("lightImg");
document.querySelectorAll(".memory").forEach(card=>{
  card.addEventListener("click",()=>{
    lightImg.src=card.dataset.img;
    lightbox.classList.add("show");
  });
});
document.getElementById("closeLightbox").addEventListener("click",()=>lightbox.classList.remove("show"));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.classList.remove("show")});

// Music
const audio=document.getElementById("audio");
const play=document.getElementById("play");
const vinyl=document.getElementById("vinyl");
const bar=document.getElementById("bar");
play.addEventListener("click",async()=>{
  if(audio.paused){
    try{await audio.play();play.textContent="❚❚";vinyl.classList.add("playing")}
    catch{alert("Masukkan lagu di assets/music/song.mp3 terlebih dahulu.")}
  }else{
    audio.pause();play.textContent="▶";vinyl.classList.remove("playing")
  }
});
audio.addEventListener("timeupdate",()=>{
  if(audio.duration)bar.style.width=(audio.currentTime/audio.duration*100)+"%";
});
audio.addEventListener("ended",()=>{play.textContent="▶";vinyl.classList.remove("playing");bar.style.width="0%"});

// Restart
document.getElementById("restart").addEventListener("click",()=>{
  audio.pause();audio.currentTime=0;play.textContent="▶";vinyl.classList.remove("playing");bar.style.width="0%";
  pin="";updatePin();error.textContent="";go("pinPage");
});

// Broken images get a friendly placeholder
document.querySelectorAll(".memory img").forEach(img=>{
  img.addEventListener("error",()=>{
    img.style.display="none";
    img.parentElement.style.background="#f6dce5";
    img.parentElement.insertAdjacentHTML("beforeend","<small style='display:grid;place-items:center;height:100%;color:#9a7181;font-family:DM Sans'>photo kamu di sini ♡</small>");
  });
});
