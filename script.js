const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
let score = 0;

let snake = [
  { x: 200, y: 200 }
];

let direction = "RIGHT";

let food = {
  x: Math.floor(Math.random() * 19 + 1) * box,
  y: Math.floor(Math.random() * 19 + 1) * box
};

document.addEventListener("keydown", changeDirection);

function changeDirection(e){
  if(e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if(e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if(e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if(e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

function draw(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw Snake
  snake.forEach((segment, index) => {
   
    ctx.fillStyle = "#39ff14";
ctx.shadowColor = "#39ff14";
    ctx.shadowBlur = 15;
    ctx.fillRect(segment.x, segment.y, box, box);
  });

  // Draw Food
 ctx.fillStyle = "#7CFF4F";
ctx.shadowColor = "#7CFF4F";
  ctx.fillRect(food.x, food.y, box, box);

  // Snake movement
  let headX = snake[0].x;
  let headY = snake[0].y;

  if(direction === "UP") headY -= box;
  if(direction === "DOWN") headY += box;
  if(direction === "LEFT") headX -= box;
  if(direction === "RIGHT") headX += box;

  // Eat food
  if(headX === food.x && headY === food.y){
    score++;
    document.getElementById("score").textContent = score;

    food = {
      x: Math.floor(Math.random() * 19 + 1) * box,
      y: Math.floor(Math.random() * 19 + 1) * box
    };
  } else {
    snake.pop();
  }

  const newHead = { x: headX, y: headY };

  // Game Over
  if(
    headX < 0 || headY < 0 ||
    headX >= canvas.width || headY >= canvas.height ||
    collision(newHead, snake)
  ){
    clearInterval(game);
    alert("Game Over 💀 Score: " + score);
  }

  snake.unshift(newHead);
}

function collision(head, array){
  return array.some(segment => segment.x === head.x && segment.y === head.y);
}

const game = setInterval(draw, 120);

document.getElementById("restart").addEventListener("click", () => {
  location.reload();
});
