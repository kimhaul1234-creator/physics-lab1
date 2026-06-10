const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d');
let angle1 = 30, n1 = 1.0, n2 = 1.5;
document.getElementById('angle').addEventListener('input', update); document.getElementById('n2').addEventListener('input', update);
function update() {
    angle1 = parseFloat(document.getElementById('angle').value); document.getElementById('a-val').innerText = angle1;
    n2 = parseFloat(document.getElementById('n2').value) / 10; document.getElementById('n2-val').innerText = n2; draw();
}
function draw() {
    ctx.clearRect(0,0,500,400); ctx.fillStyle="#e0eafc"; ctx.fillRect(0,200,500,200);
    ctx.strokeStyle="#7f8c8d"; ctx.setLineDash([5,5]); ctx.beginPath(); ctx.moveTo(250,50); ctx.lineTo(250,350); ctx.stroke(); ctx.setLineDash([]);
    let rad1 = (angle1 * Math.PI)/180; let sin2 = (n1 * Math.sin(rad1)) / n2;
    let inX = 250 - Math.tan(rad1)*150, inY = 50;
    ctx.strokeStyle="#ff4757"; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(inX, inY); ctx.lineTo(250,200); ctx.stroke(); // 입사광
    if(sin2 > 1.0) { // 전반사 조건 처리
        document.getElementById('total-reflection').innerText = "임계각 초과: 완전 전반사 발생"; document.getElementById('d-ref-angle').innerText = "N/A";
        let refX = 250 + Math.tan(rad1)*150; ctx.beginPath(); ctx.moveTo(250,200); ctx.lineTo(refX, 50); ctx.stroke();
    } else {
        document.getElementById('total-reflection').innerText = ""; let rad2 = Math.asin(sin2);
        document.getElementById('d-ref-angle').innerText = (rad2 * 180 / Math.PI).toFixed(1);
        let outX = 250 + Math.tan(rad2)*150, outY = 350; ctx.beginPath(); ctx.moveTo(250,200); ctx.lineTo(outX, outY); ctx.stroke(); // 굴절광
    }
}
draw();