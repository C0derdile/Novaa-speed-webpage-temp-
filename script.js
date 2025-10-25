// Minimal star-field interactive background
const canvas = document.createElement('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.pointerEvents = "none";
document.getElementById('background-canvas').appendChild(canvas);
const ctx = canvas.getContext('2d');

// Create tiny stars
let stars = [];
for (let i = 0; i < 120; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 0.8 + 0.2,
    vx: (Math.random()-0.5) * 0.05,
    vy: (Math.random()-0.5) * 0.05
  });
}

let mouse = { x: canvas.width/2, y: canvas.height/2 };

window.addEventListener('mousemove', function(e){
  mouse.x = e.clientX; mouse.y = e.clientY;
});

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for(let star of stars){
    star.x += star.vx + ((mouse.x - star.x) * 0.00008);
    star.y += star.vy + ((mouse.y - star.y) * 0.00008);
    if(star.x<0) star.x=canvas.width; if(star.x>canvas.width) star.x=0;
    if(star.y<0) star.y=canvas.height; if(star.y>canvas.height) star.y=0;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI*2);
    ctx.fillStyle = "#ececec";
    ctx.globalAlpha = 0.7;
    ctx.fill();
  }
  requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
// Show credits only while scrolling
let credits = document.querySelector('.credits');
let scrollTimeout = null;

window.addEventListener('scroll', function() {
  if (credits) {
    credits.classList.add('active');
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      credits.classList.remove('active');
    }, 3400); // show for 0.7 seconds after you stop scrolling
  }
});
