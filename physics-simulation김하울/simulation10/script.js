const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d');
let freq = 400, electrons = [];
document.getElementById('freq').addEventListener('input', (e) => { freq = parseInt(e.target.value); document.getElementById('f-val').innerText = freq; });
function draw() {
    ctx.clearRect(0,0,500,350); ctx.fillStyle="#7f8c8d"; ctx.fillRect(80,100,20,150); // 음극판
    ctx.fillStyle="#bdc3c7"; ctx.fillRect(380,100,20,150); // 양극판
    // 빛 입사 화살표
    ctx.strokeStyle = freq >= 520 ? "#f1c40f" : "#34495e"; ctx.lineWidth=4;
    ctx.beginPath(); ctx.moveTo(20,50); ctx.lineTo(75,120); ctx.stroke();
    if(freq >= 520) {
        document.getElementById('result-text').innerText = "광전자 방출 발생! 전류가 흐릅니다."; document.getElementById('result-text').style.color="red";
        if(Math.random() < 0.1) electrons.push({ x: 100, y: 100+Math.random()*130 });
    } else {
        document.getElementById('result-text').innerText = "진동수 미달: 전자가 방출되지 않습니다."; document.getElementById('result-text').style.color="green";
    }
    ctx.fillStyle="#3498db";
    electrons.forEach((el, idx) => { el.x += 3; ctx.beginPath(); ctx.arc(el.x, el.y, 5, 0, Math.PI*2); ctx.fill(); if(el.x > 375) electrons.splice(idx, 1); });
    requestAnimationFrame(draw);
}
draw();