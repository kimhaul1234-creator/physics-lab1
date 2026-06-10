const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d');
let length = 150, angle = 45 * Math.PI / 180, angularVelocity = 0, angularAcceleration = 0, g = 9.8, t = 0, isRunning = false;
document.getElementById('length').addEventListener('input', (e) => { length = parseFloat(e.target.value); document.getElementById('l-val').innerText = length; draw(); });
document.getElementById('start-btn').addEventListener('click', () => { isRunning = !isRunning; document.getElementById('start-btn').innerText = isRunning ? "일시정지" : "시작"; if(isRunning) loop(); });
document.getElementById('reset-btn').addEventListener('click', () => { isRunning = false; angle = 45 * Math.PI / 180; angularVelocity = 0; t = 0; document.getElementById('start-btn').innerText = "시작"; draw(); });
function draw() {
    ctx.clearRect(0,0,500,400); ctx.fillStyle="#2c3e50"; ctx.fillRect(200,40,100,10);
    let x = 250 + length * Math.sin(angle), y = 50 + length * Math.cos(angle);
    ctx.beginPath(); ctx.moveTo(250,50); ctx.lineTo(x,y); ctx.strokeStyle="#7f8c8d"; ctx.lineWidth=3; ctx.stroke();
    ctx.beginPath(); ctx.arc(x,y,20,0,Math.PI*2); ctx.fillStyle="#e74c3c"; ctx.fill(); ctx.stroke();
    document.getElementById('d-time').innerText = t.toFixed(2); document.getElementById('d-angle').innerText = (angle * 180 / Math.PI).toFixed(1);
}
function loop() { if(!isRunning) return; angularAcceleration = -(g / length) * Math.sin(angle); angularVelocity += angularAcceleration * 0.15; angle += angularVelocity * 0.15; t += 0.02; draw(); requestAnimationFrame(loop); }
draw();