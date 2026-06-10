const canvas = document.getElementById('simCanvas');
const ctx = canvas.getContext('2d');

const velocityInput = document.getElementById('velocity');
const angleInput = document.getElementById('angle');
const vVal = document.getElementById('v-val');
const aVal = document.getElementById('a-val');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');

const dataTime = document.getElementById('data-time');
const dataX = document.getElementById('data-x');
const dataY = document.getElementById('data-y');

const g = 9.8; 
let v0 = parseFloat(velocityInput.value);
let angleDeg = parseFloat(angleInput.value);

let t = 0;
let posX = 0;
let posY = 0;
let isRunning = false;
let animationFrameId;
let lastTime = 0;
let trajectoryPath = []; // 이동 궤적 선을 기록하기 위한 배열

velocityInput.addEventListener('input', (e) => {
    vVal.innerText = e.target.value;
    v0 = parseFloat(e.target.value);
});

angleInput.addEventListener('input', (e) => {
    aVal.innerText = e.target.value;
    angleDeg = parseFloat(e.target.value);
});

function updatePhysics(dt) {
    t += dt;
    const angleRad = (angleDeg * Math.PI) / 180;
    
    // 2차원 포물선 운동 수식 역학 연산
    posX = v0 * Math.cos(angleRad) * t;
    posY = (v0 * Math.sin(angleRad) * t) - (0.5 * g * t * t);

    if (posY <= 0 && t > 0.1) {
        posY = 0;
        isRunning = false;
        startBtn.innerText = "발사";
        cancelAnimationFrame(animationFrameId);
    } else {
        trajectoryPath.push({x: posX, y: posY});
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 지면 그리기
    ctx.fillStyle = '#2ed573';
    ctx.fillRect(0, canvas.height - 30, canvas.width, 30);

    const scale = 1.5; // 화면 스케일 가시화 배율 조정

    // 지나온 점선 경로 그리기
    ctx.beginPath();
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    for(let i=0; i<trajectoryPath.length; i++) {
        let tx = 30 + trajectoryPath[i].x * scale;
        let ty = canvas.height - 30 - trajectoryPath[i].y * scale;
        if(i === 0) ctx.moveTo(tx, ty);
        else ctx.lineTo(tx, ty);
    }
    ctx.stroke();
    ctx.setLineDash([]); // 대시 상태 리셋

    // 발사체 공 오브젝트 드로잉
    const canvasX = 30 + posX * scale;
    const canvasY = canvas.height - 30 - posY * scale;

    ctx.beginPath();
    ctx.arc(canvasX, canvasY, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#3498db';
    ctx.fill();
    ctx.closePath();

    // 계측 정보 바인딩
    dataTime.innerText = t.toFixed(2);
    dataX.innerText = posX.toFixed(1);
    dataY.innerText = posY.toFixed(1);
}

function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    let dt = (timestamp - lastTime) / 1000;
    if(dt > 0.1) dt = 0.1;
    lastTime = timestamp;

    if (isRunning) {
        updatePhysics(dt);
        draw();
        animationFrameId = requestAnimationFrame(loop);
    }
}

startBtn.addEventListener('click', () => {
    if (!isRunning) {
        if(posY === 0 && t > 0) { 
            reset();
        }
        isRunning = true;
        lastTime = 0;
        animationFrameId = requestAnimationFrame(loop);
        startBtn.innerText = "진행중";
    }
});

function reset() {
    isRunning = false;
    cancelAnimationFrame(animationFrameId);
    t = 0;
    posX = 0;
    posY = 0;
    trajectoryPath = [];
    startBtn.innerText = "발사";
    draw();
}

resetBtn.addEventListener('click', reset);

draw();