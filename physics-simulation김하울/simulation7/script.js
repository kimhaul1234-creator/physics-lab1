const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d');
let sourceX = 100, sourceY = 175, speed = 2, waves = [], isRunning = false, frame = 0;
document.getElementById('speed').addEventListener('input', (e) => { speed = parseFloat(e.target.value); document.getElementById('s-val').innerText = speed; });
document.getElementById('start-btn').addEventListener('click', () => { isRunning = !isRunning; if(isRunning) loop(); });
function loop() {
    if(!isRunning) return; frame++; ctx.clearRect(0,0,550,350);
    if(frame % 20 === 0) waves.push({ x: sourceX, y: sourceY, r: 10 });
    sourceX += speed; if(sourceX > 500) sourceX = 50;
    ctx.fillStyle="#e74c3c"; ctx.beginPath(); ctx.arc(sourceX, sourceY, 8, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle="#3498db"; ctx.lineWidth=1.5;
    waves.forEach((w, index) => { w.r += 2; ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI*2); ctx.stroke(); if(w.r > 300) waves.splice(index, 1); });
    requestAnimationFrame(loop);
}
ctx.fillStyle="#e74c3c"; ctx.beginPath(); ctx.arc(sourceX, sourceY, 8, 0, Math.PI*2); ctx.fill();