const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d');
let m1 = 2, v1 = 4, m2 = 2, v2 = 0, x1 = 50, x2 = 300, isRunning = false, collided = false;
document.getElementById('m1').addEventListener('input', (e) => { m1 = parseFloat(e.target.value); document.getElementById('m1-val').innerText = m1; });
document.getElementById('v1').addEventListener('input', (e) => { v1 = parseFloat(e.target.value); document.getElementById('v1-val').innerText = v1; document.getElementById('d-v1').innerText = v1.toFixed(1); });
document.getElementById('start-btn').addEventListener('click', () => { isRunning = true; loop(); });
document.getElementById('reset-btn').addEventListener('click', () => { isRunning = false; collided = false; x1 = 50; x2 = 300; v2 = 0; v1 = parseFloat(document.getElementById('m1').value); draw(); });
function draw() {
    ctx.clearRect(0,0,550,350); ctx.fillStyle="#bdc3c7"; ctx.fillRect(0,250,550,10);
    ctx.fillStyle="#3498db"; ctx.fillRect(x1,200,60,50); ctx.fillStyle="white"; ctx.fillText("A", x1+25, 230);
    ctx.fillStyle="#e67e22"; ctx.fillRect(x2,200,60,50); ctx.fillStyle="white"; ctx.fillText("B", x2+25, 230);
    document.getElementById('d-v1').innerText = v1.toFixed(1); document.getElementById('d-v2').innerText = v2.toFixed(1);
}
function loop() {
    if(!isRunning) return;
    if(!collided && (x1 + 60 >= x2)) {
        let nv1 = ((m1 - m2) * v1) / (m1 + m2); let nv2 = (2 * m1 * v1) / (m1 + m2);
        v1 = nv1; v2 = nv2; collided = true;
    }
    x1 += v1 * 0.5; x2 += v2 * 0.5; draw(); requestAnimationFrame(loop);
}
draw();