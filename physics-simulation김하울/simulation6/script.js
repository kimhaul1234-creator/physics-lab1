const canvas = document.getElementById('canvas'); const ctx = canvas.getContext('2d');
let phaseDiff = 0, timeOffset = 0;
document.getElementById('phase').addEventListener('input', (e) => {
    phaseDiff = parseFloat(e.target.value); document.getElementById('p-val').innerText = phaseDiff;
    document.getElementById('analysis-text').innerText = phaseDiff === 180 ? "위상이 반대이므로 상쇄 간섭이 일어납니다." : "두 마루가 중합되어 보강 간섭이 일어납니다.";
});
function draw() {
    ctx.clearRect(0,0,500,400); timeOffset += 0.05;
    // 파동 1 (파란색)
    ctx.beginPath(); ctx.strokeStyle="rgba(52, 152, 219, 0.5)"; ctx.lineWidth=2;
    for(let x=0; x<500; x++) { let y = 100 + Math.sin(x*0.05 + timeOffset)*30; if(x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y); } ctx.stroke();
    // 파동 2 (붉은색)
    ctx.beginPath(); ctx.strokeStyle="rgba(231, 76, 60, 0.5)"; ctx.lineWidth=2;
    let rad = (phaseDiff * Math.PI) / 180;
    for(let x=0; x<500; x++) { let y = 200 + Math.sin(x*0.05 + timeOffset + rad)*30; if(x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y); } ctx.stroke();
    // 합성파 (검은색 두꺼운선)
    ctx.beginPath(); ctx.strokeStyle="#2c3e50"; ctx.lineWidth=4;
    for(let x=0; x<500; x++) {
        let y1 = Math.sin(x*0.05 + timeOffset)*30; let y2 = Math.sin(x*0.05 + timeOffset + rad)*30;
        let destY = 320 + (y1 + y2); if(x===0) ctx.moveTo(x,destY); else ctx.lineTo(x,destY);
    } ctx.stroke();
    requestAnimationFrame(draw);
}
draw();