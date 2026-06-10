const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d');
let particles = [], temp = 300, isRunning = false, pressure = 0;
for(let i=0; i<25; i++) particles.push({ x:100+Math.random()*200, y:100+Math.random()*150, vx:(Math.random()-0.5)*4, vy:(Math.random()-0.5)*4 });
document.getElementById('temp').addEventListener('input', (e) => { temp = parseFloat(e.target.value); document.getElementById('t-val').innerText = temp; particles.forEach(p => { let speed = Math.sqrt(temp/100); p.vx = Math.sign(p.vx)*speed; p.vy = Math.sign(p.vy)*speed; }); });
document.getElementById('start-btn').addEventListener('click', () => { isRunning = !isRunning; if(isRunning) loop(); });
document.getElementById('reset-btn').addEventListener('click', () => { isRunning = false; pressure = 0; document.getElementById('d-press').innerText="0.0"; draw(); });
function draw() {
    ctx.clearRect(0,0,400,350); ctx.strokeStyle="#2c3e50"; ctx.lineWidth=5; ctx.strokeRect(50,50,300,250);
    ctx.fillStyle="#9b59b6"; particles.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI*2); ctx.fill(); });
}
function loop() {
    if(!isRunning) return;
    particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if(p.x <= 56 || p.x >= 344) { p.vx *= -1; pressure += 0.1; }
        if(p.y <= 56 || p.y >= 294) { p.vy *= -1; pressure += 0.1; }
    });
    document.getElementById('d-press').innerText = (pressure * (temp/300)).toFixed(1);
    draw(); requestAnimationFrame(loop);
}
draw();