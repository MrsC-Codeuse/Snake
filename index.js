alert("Bienvenue dans le jeu Snake ! Utilisez les flèches du clavier pour déplacer le serpent et manger la nourriture. Bonne chance !");
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [
{x: 10, y: 10}
];

let food = {
x: 5,
y: 5
};

let dx = 0;
let dy = 0;
let score = 0;
let gameRunning = true;

function gameLoop() {
if (!gameRunning) return;


moveSnake();

if (checkCollision()) {
    gameOver();
    return;
}

drawGame();

setTimeout(gameLoop, 150);


}

function moveSnake() {
const head = {
x: snake[0].x + dx,
y: snake[0].y + dy
};


snake.unshift(head);

if (head.x === food.x && head.y === food.y) {
    score++;
    scoreDisplay.textContent = score;
    spawnFood();
} else {
    snake.pop();
}


}

function spawnFood() {
food = {
x: Math.floor(Math.random() * tileCount),
y: Math.floor(Math.random() * tileCount)
};
}

function drawGame() {


ctx.fillStyle = "#020617";
ctx.fillRect(0, 0, canvas.width, canvas.height);

ctx.fillStyle = "red";
ctx.fillRect(
    food.x * gridSize,
    food.y * gridSize,
    gridSize,
    gridSize
);

ctx.fillStyle = "#22c55e";

snake.forEach(part => {
    ctx.fillRect(
        part.x * gridSize,
        part.y * gridSize,
        gridSize - 2,
        gridSize - 2
    );
});


}

function checkCollision() {


const head = snake[0];

if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= tileCount ||
    head.y >= tileCount
) {
    return true;
}

for (let i = 1; i < snake.length; i++) {
    if (
        head.x === snake[i].x &&
        head.y === snake[i].y
    ) {
        return true;
    }
}

return false;


}

function gameOver() {
gameRunning = false;


ctx.fillStyle = "white";
ctx.font = "30px Arial";
ctx.textAlign = "center";

ctx.fillText(
    "GAME OVER",
    canvas.width / 2,
    canvas.height / 2
);


}

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {


const key = event.key;

if (key === "ArrowUp" && dy === 0) {
    dx = 0;
    dy = -1;
}

if (key === "ArrowDown" && dy === 0) {
    dx = 0;
    dy = 1;
}

if (key === "ArrowLeft" && dx === 0) {
    dx = -1;
    dy = 0;
}

if (key === "ArrowRight" && dx === 0) {
    dx = 1;
    dy = 0;
}

}

restartBtn.addEventListener("click", restartGame);

function restartGame() {

snake = [{x: 10, y: 10}];

dx = 0;
dy = 0;

score = 0;
scoreDisplay.textContent = score;

spawnFood();

gameRunning = true;

gameLoop();

}

gameLoop();
