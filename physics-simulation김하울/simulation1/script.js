const canvas = document.getElementById('simCanvas');
const ctx = canvas.getContext('2d');

const gravityInput = document.getElementById('gravity');
const heightInput = document.getElementById('height');
const gVal = document.getElementById('g-val');
const hVal = document.getElementById('h-val');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');

const dataTime = document.getElementById('data-time');
const dataHeight = document.getElementById('data-height');
const dataVelocity = document.getElementById('data-velocity');

let g = parseFloat(gravityInput.value);
let initialHeight = parseFloat(heightInput.value);
let y = initialHeight; 
let v = 0;
let t = 0;
let isRunning = false;
let animationFrameId;
let lastTime = 0;

gravityInput.addEventListener('input', (e) => {
    gVal.innerText = e.target.value;
    g = parseFloat(e.target.value);
});

heightInput.addEventListener('input', (e) => {
    hVal.innerText = e.target.value;
    if (!isRunning) {
        initialHeight = parseFloat(e.target.value);
        y = initialHeight;
        draw();
    }
});

function updatePhysics(dt) {
    if (y <= 0) {
        y = 0;
        v = 0;
        isRunning = false;
        startBtn.innerText = "시작";
        cancelAnimationFrame(animationFrameId);
        return;
    }
    t += dt;
    v = g * t;
    y = initialHeight - (0.5 * g * t * t);
    if(y < 0) y = 0;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 지면 그리기
    ctx.fillStyle = '#2ed573';
    ctx.fillRect(0, canvas.height - 30, canvas.width, 30);

    // 공 그리기 (픽셀 해상도 좌표 맵핑 포함)
    const canvasY = canvas.height - 30 - (y * (canvas.height - 80) / 400);
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvasY, 15, 0, Math.PI * 2);
    ctx.fillStyle = '#ff4757';
    ctx.fill();
    ctx.closePath();

    // 데이터 컴포넌트 실시간 출력
    dataTime.innerText = t.toFixed(2);
    dataHeight.innerText = y.toFixed(1);
    dataVelocity.innerText = v.toFixed(1);
}

function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    let dt = (timestamp - lastTime) / 1000;
    if(dt > 0.1) dt = 0.1; // 브라우저 백그라운드 다운 버그 방지
    lastTime = timestamp;

    if (isRunning) {
        updatePhysics(dt);
        draw();
        animationFrameId = requestAnimationFrame(loop);
    }
}

startBtn.addEventListener('click', () => {
    if (!isRunning && y > 0) {
        isRunning = true;
        lastTime = 0;
        animationFrameId = requestAnimationFrame(loop);
        startBtn.innerText = "일시정지";
    } else {
        isRunning = false;
        cancelAnimationFrame(animationFrameId);
        startBtn.innerText = "시작";
    }
});

resetBtn.addEventListener('click', () => {
    isRunning = false;
    cancelAnimationFrame(animationFrameId);
    t = 0;
    v = 0;
    y = initialHeight;
    startBtn.innerText = "시작";
    draw();
});

draw();