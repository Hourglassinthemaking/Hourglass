const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Paddles
const leftPaddle = { x: 20, y: 150, w: 10, h: 80, speed: 6, score: 0 };
const rightPaddle = { x: 770, y: 150, w: 10, h: 80, speed: 6, score: 0 };

// Ball
const ball = { x: 400, y: 200, r: 8, vx: 5, vy: 5 };

// Input
const keys = {};
document.addEventListener("keydown", e => { keys[e.key] = true; });
document.addEventListener("keyup", e => { keys[e.key] = false; });

// Update positions
function update() {
  // Left paddle (W/S)
  if (keys['w'] && leftPaddle.y > 0) leftPaddle.y -= leftPaddle.speed;
  if (keys['s'] && leftPaddle.y + leftPaddle.h < canvas.height) leftPaddle.y += leftPaddle.speed;

  // Right paddle (ArrowUp/ArrowDown)
  if (keys['ArrowUp'] && rightPaddle.y > 0) rightPaddle.y -= rightPaddle.speed;
  if (keys['ArrowDown'] && rightPaddle.y + rightPaddle.h < canvas.height) rightPaddle.y += rightPaddle.speed;

  // Move ball
  ball.x += ball.vx;
  ball.y += ball.vy;

  // Bounce off top/bottom
  if (ball.y < 0 || ball.y > canvas.height) ball.vy *= -1;

  // Ball hits left paddle
  if (
    ball.x - ball.r < leftPaddle.x + leftPaddle.w &&
    ball.y > leftPaddle.y &&
    ball.y < leftPaddle.y + leftPaddle.h
  ) {
    ball.vx *= -1.1; // reverse and increase speed by 10%
    ball.vy *= 1.1;
    leftPaddle.score += 1;
  }

  // Ball hits right paddle
  if (
    ball.x + ball.r > rightPaddle.x &&
    ball.y > rightPaddle.y &&
    ball.y < rightPaddle.y + rightPaddle.h
  ) {
    ball.vx *= -1.1; // reverse and increase speed by 10%
    ball.vy *= 1.1;
    rightPaddle.score += 1;
  }

  // Reset ball if it goes past paddles
  if (ball.x < 0 || ball.x > canvas.width) {
    ball.x = 400;
    ball.y = 200;
    ball.vx = 5 * (ball.vx < 0 ? 1 : -1); // reset speed
    ball.vy = 5;
  }
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw paddles
  ctx.fillStyle = "white";
  ctx.fillRect(leftPaddle.x, leftPaddle.y, leftPaddle.w, leftPaddle.h);
  ctx.fillRect(rightPaddle.x, rightPaddle.y, rightPaddle.w, rightPaddle.h);

  // Draw ball
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();

  // Draw scores
  ctx.font = "20px sans-serif";
  ctx.fillText(`Left: ${leftPaddle.score}`, 50, 30);
  ctx.fillText(`Right: ${rightPaddle.score}`, 650, 30);
}

// Game loop
function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();
