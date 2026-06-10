const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d');
let magY = 40, isRunning = false, current = 0;
document.getElementById('start-btn').addEventListener('click', () => { isRunning = true; magY = 40; loop(); });
function draw() {
    ctx.clearRect(0,0,500,400); // 코일
    ctx.fillStyle="#7f8c8d"; ctx.fillRect(200,200,100,60); ctx.strokeStyle="#f1c40f"; ctx.lineWidth=6;
    for(let i=0; i<5; i++) { ctx.beginPath(); ctx.arc(250, 210+i*10, 45, 0, Math.PI); ctx.stroke(); }
    // 자석 오브젝트
    ctx.fillStyle="#e74c3c"; ctx.fillRect(235, magY, 30, 40); ctx.fillStyle="white"; ctx.fillText("N", 245, magY+25);
    document.getElementById('d-current').innerText = current.toFixed(1);
}
function loop() {
    if(!isRunning) return; magY += 4;
    if(magY >= 140 && magY <= 190) current = 15.5; // 다가올때 정방향 유도전류
    else if(magY >= 240 && magY <= 290) current = -15.5; // 멀어질때 렌츠의 법칙 역전류
    else current = 0;
    if(magY > 360) { isRunning = false; current = 0; }
    draw(); if(isRunning) requestAnimationFrame(loop);
}
draw();