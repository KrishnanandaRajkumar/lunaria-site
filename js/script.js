document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- TABLE STYLER ---------------- */
  const table = document.getElementById('stylerTable');
  if(table){
    const original = {
      width: table.style.width || '',
      border: table.style.border || '',
      borderSpacing: table.style.borderSpacing || '',
      bgRows: Array.from(table.tBodies[0].rows).map(r => r.style.background || '')
    };
    const w200 = document.getElementById('width200');
    const w500 = document.getElementById('width500');
    if(w200) w200.addEventListener('click', ()=> table.style.width = '200px');
    if(w500) w500.addEventListener('click', ()=> table.style.width = '500px');

    const b1 = document.getElementById('b1'), b10 = document.getElementById('b10'), b20 = document.getElementById('b20');
    if(b1) b1.addEventListener('click', ()=>{
      table.style.border = '1px solid rgba(255,255,255,0.08)';
      table.style.borderSpacing = '1px';
    });
    if(b10) b10.addEventListener('click', ()=>{
      table.style.border = '10px solid rgba(255,255,255,0.06)';
      table.style.borderSpacing = '10px';
    });
    if(b20) b20.addEventListener('click', ()=>{
      table.style.border = '20px solid rgba(255,255,255,0.06)';
      table.style.borderSpacing = '20px';
    });

    const bgChange = document.getElementById('bgChange');
    if(bgChange) bgChange.addEventListener('click', ()=>{
      const rows = table.tBodies[0].rows;
      for(let r of rows){
        Array.from(r.cells).forEach(cell => {
          cell.style.background = 'rgba(177,156,255,0.08)';
        });
      }
    });

    const reset = document.getElementById('resetTable');
    if(reset) reset.addEventListener('click', ()=>{
      table.style.width = original.width;
      table.style.border = original.border;
      table.style.borderSpacing = original.borderSpacing;
      const rows = table.tBodies[0].rows;
      rows.forEach((r,i)=> r.style.background = original.bgRows[i] || '');
    });
  }

  /* ---------------- POLAROID SWITCHER ---------------- */
  const polaroidImg = document.getElementById('polaroidImg');
  const counter = document.getElementById('imgCounter');
  if(polaroidImg && counter){
    const imgs = [
      'images/polaroid1.jpeg',
      'images/polaroid2.jpeg',
      'images/polaroid3.jpeg',
      'images/polaroid4.jpeg',
      'images/polaroid5.jpeg'
    ];
    let idx = 0;
    function show(i){
      idx = (i + imgs.length) % imgs.length;
      polaroidImg.src = imgs[idx];
      counter.textContent = `Image ${idx+1} of ${imgs.length}`;
    }
    document.getElementById('prev')?.addEventListener('click', ()=> show(idx-1));
    document.getElementById('next')?.addEventListener('click', ()=> show(idx+1));
    show(0);
  }

  /* ---------------- FLOATING LANTERNS ---------------- */
  const lanternContainer = document.createElement('div');
  lanternContainer.classList.add('floating-lanterns');
  document.body.appendChild(lanternContainer);

  const lanternImages = ['images/lantern1.jpeg','images/lantern2.jpeg'];
  const lanternCount = 3; // subtle effect
  for(let i=0;i<lanternCount;i++){
    const lantern = document.createElement('img');
    lantern.src = lanternImages[Math.floor(Math.random()*lanternImages.length)];
    lantern.style.position = 'absolute';
    lantern.style.width = '30px';
    lantern.style.height = 'auto';
    lantern.style.zIndex = 1000;
    lantern.style.top = (Math.random()*50 + 10) + 'vh';
    lantern.style.left = Math.random()*90 + 'vw';
    lantern.style.animationDuration = (3 + Math.random()*3) + 's';
    lanternContainer.appendChild(lantern);
  }

  /* ---------------- DRAGON FACE HOVER & CLICK ---------------- */
  const dragonFace = document.getElementById('dragonFace');
  if(dragonFace){
    dragonFace.style.transition = 'transform 0.3s ease';
    dragonFace.addEventListener('mouseover', ()=> dragonFace.style.transform = 'scale(1.05)');
    dragonFace.addEventListener('mouseout', ()=> dragonFace.style.transform = 'scale(1)');
    // clickable image map redirect
    dragonFace.addEventListener('click', ()=> window.location.href = 'about.html');
  }

  /* ---------------- CONTACT PAGE CANVAS ---------------- */
  function drawLunaria(){
    const c = document.getElementById('lunariaCanvas');
    if(!c) return;
    const ctx = c.getContext('2d');
    const DPR = window.devicePixelRatio || 1;
    const W = 900, H = 380;
    c.width = W * DPR; c.height = H * DPR;
    c.style.width = W + 'px'; c.style.height = H + 'px';
    ctx.setTransform(DPR,0,0,DPR,0,0);

    // Night sky gradient
    const g = ctx.createLinearGradient(0,0,W,H);
    g.addColorStop(0, '#060319');
    g.addColorStop(0.6, '#0b1030');
    g.addColorStop(1, '#120826');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,W,H);

    // Moon
    ctx.beginPath();
    ctx.arc(720,90,68,0,Math.PI*2);
    ctx.fillStyle = '#f6f3ff';
    ctx.fill();

    // Moon glow
    const glow = ctx.createRadialGradient(720,90,10,720,90,120);
    glow.addColorStop(0,'rgba(241,236,255,0.22)');
    glow.addColorStop(1,'rgba(241,236,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.rect(620,0,260,180);
    ctx.fill();

    // Rolling hills / temple silhouettes
    ctx.fillStyle = 'rgba(10,8,20,0.95)';
    ctx.beginPath();
    ctx.moveTo(0,310);
    ctx.quadraticCurveTo(160,240,320,300);
    ctx.quadraticCurveTo(420,340,520,300);
    ctx.quadraticCurveTo(640,240,900,310);
    ctx.lineTo(900,380); ctx.lineTo(0,380); ctx.closePath();
    ctx.fill();

    // Small temple rooftop
    ctx.fillStyle = 'rgba(25,20,36,0.98)';
    ctx.fillRect(260,240,60,30);
    ctx.fillRect(330,220,8,60);

    // Stars
    for(let i=0;i<140;i++){
      const x = Math.random()*W, y = Math.random()*120;
      const s = Math.random()*1.6;
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${0.4 + Math.random()*0.9})`;
      ctx.arc(x,y,s,0,Math.PI*2);
      ctx.fill();
    }

    // Dragon silhouette
    ctx.save();
    ctx.translate(420,140);
    ctx.scale(1.0,1.0);
    ctx.beginPath();
    ctx.moveTo(-120,30);
    ctx.quadraticCurveTo(-60,-20,0,0);
    ctx.quadraticCurveTo(40,8,90,-10);
    ctx.quadraticCurveTo(120,-20,150,0);
    ctx.quadraticCurveTo(110,18,70,12);
    ctx.quadraticCurveTo(30,20,0,40);
    ctx.quadraticCurveTo(-30,60,-70,56);
    ctx.quadraticCurveTo(-100,54,-120,30);
    ctx.closePath();
    ctx.fillStyle = 'rgba(14,8,24,0.98)';
    ctx.fill();
    // small wing
    ctx.beginPath();
    ctx.moveTo(-10,5);
    ctx.quadraticCurveTo(30,-30,80,-10);
    ctx.quadraticCurveTo(40,10,0,18);
    ctx.closePath();
    ctx.fillStyle = 'rgba(20,14,34,0.98)';
    ctx.fill();
    // highlight
    ctx.beginPath();
    ctx.moveTo(70,-10);
    ctx.quadraticCurveTo(50,-6,30,2);
    ctx.quadraticCurveTo(10,6,-6,12);
    ctx.fillStyle = 'rgba(185,155,255,0.08)';
    ctx.fill();
    ctx.restore();
  }

  setTimeout(drawLunaria, 120);

});