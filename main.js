const cube = document.querySelector(".container .square1");
const world = document.querySelector(".container .world");
cube.style.backgroundColor = "green";

let cubeDirection = { x: 101, y: 400 };
let worldDirectionX = 0;

let currentKey = null;

const handleKeyDown = (e) => {
  if (e.key == "w") {
    currentKey = "W";
  } else if (e.key == "a") {
    currentKey = "A";
  } else if (e.key == "s") {
    currentKey = "S";
  } else if (e.key == "d") {
    currentKey = "D";
  } else if (e.key == " ") {
    currentKey = "SPACE";
  }
  console.log(currentKey);
};

const handleKeyUp = () => {
  currentKey = null;
  console.log(currentKey);
};

window.addEventListener("keydown", (e) => handleKeyDown(e));
window.addEventListener("keyup", (e) => handleKeyUp(e));

const playerMove = () => {
  if (cubeDirection.x <= window.innerWidth / 2 && currentKey == "D") {
    cubeDirection.x += 10;
  } else if (cubeDirection.x > window.innerWidth / 2 && currentKey == "D") {
    worldDirectionX -= 10;
    console.log("world -");
  }

  if (cubeDirection.x >= 100 && currentKey == "A") {
    cubeDirection.x -= 10;
  } else if (
    cubeDirection.x < 100 &&
    currentKey == "A" &&
    worldDirectionX <= 0
  ) {
    worldDirectionX += 10;
    console.log("world + ");
  }

  cube.style.left = cubeDirection.x + "px";
  cube.style.top = cubeDirection.y + "px";
  world.style.left = worldDirectionX + "px";
  console.log(cubeDirection.x);
};

const gameLoop = () => {
  playerMove();
  requestAnimationFrame(gameLoop);
};
gameLoop();
