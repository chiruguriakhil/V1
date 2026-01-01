
let currentQuote = 0;
const quotes = [
  "Love is patient, love is kind.",
  "God is the center of our marriage.",
  "Two hearts, one soul.",
  "What God joins together.",
  "Marriage is a holy covenant.",
  "Faith makes love stronger.",
  "Together forever.",
  "Blessed by God.",
  "Love never fails.",
  "Forever starts today."
];

function goToPage(n){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page'+n).classList.add('active');
}

function nextQuote(){
  if(currentQuote < quotes.length){
    document.getElementById('quoteBox').innerText = quotes[currentQuote];
    currentQuote++;
  } else {
    goToPage(3);
  }
}

function lockPage(){
  document.getElementById('lockPopup').style.display='block';
}

function unlock(){
  if(document.getElementById('lockPass').value == '7'){
    document.getElementById('lockPopup').style.display='none';
  }
}

function emojiRain(e){
  for(let i=0;i<20;i++){
    let s=document.createElement('span');
    s.innerText=e;
    s.style.position='fixed';
    s.style.left=Math.random()*100+'%';
    s.style.top='0';
    s.style.fontSize='24px';
    document.body.appendChild(s);
    s.animate([{top:'0px'},{top:'100vh'}],{duration:2000});
    setTimeout(()=>s.remove(),2000);
  }
}
