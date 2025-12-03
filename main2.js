//world constant
const deg = Math.PI / 180;

function Player(x, y, z, rx, ry) {
  this.x = x;
  this.y = y;
  this.z = z;
  this.rx = rx;
  this.ry = ry;
}

//variables for movement
const pressedKey = {
  left: 0,
  right: 0,
  forward: 0,
  back: 0,
  up: 0,
};
// var PressLeft = 0;
// var PressRight = 0;
// var PressForward = 0;
// var PressBack = 0;
// var PressUp = 0;
const mouse = { x: 0, y: 0 };
// var MouseX = 0;
// var MouseY = 0;

//if the key is pressed
document.addEventListener("keydown", (event) => {
  if (event.key == "w") {
    pressedKey.forward = 1;
  }
  if (event.key == "s") {
    pressedKey.back = 1;
  }
  if (event.key == "d") {
    pressedKey.right = 1;
  }
  if (event.key == "a") {
    pressedKey.left = 1;
  }
  if (event.key == " ") {
    PressUp = 1;
  }
});

//if the key is released
document.addEventListener("keyup", (event) => {
  if (event.key == "w") {
    pressedKey.forward = 0;
  }
  if (event.key == "s") {
    pressedKey.back = 0;
  }
  if (event.key == "d") {
    pressedKey.right = 0;
  }
  if (event.key == "a") {
    pressedKey.left = 0;
  }
  if (event.key == " ") {
    PressUp = 0;
  }
});

//mouse movement listener
document.addEventListener("mousemove", (event) => {
  mouse.x = event.movementX;
  mouse.y = event.movementY;
});

const pawn = new Player(0, 0, 0, 0, 0);
const world = document.getElementById("world");
const container = document.getElementById("container");

container.onclick = () => {
  container.requestPointerLock();
};

function update() {
  //count movement
  dx =
    Math.cos(pawn.ry * deg) * (pressedKey.right - pressedKey.left) -
    Math.sin(pawn.ry * deg) * (pressedKey.forward - pressedKey.back);
  dz =
    -Math.sin(pawn.ry * deg) * (pressedKey.right - pressedKey.left) -
    Math.cos(pawn.ry * deg) * (pressedKey.forward - pressedKey.back);
  //dx = PressRight - PressLeft;
  //dz = - (PressForward - PressBack);
  dy = -pressedKey.up;
  drx = mouse.y;
  dry = -mouse.x;
  mouse.y = mouse.x = 0;

  //add movement to the coordinates
  pawn.x = pawn.x + dx;
  pawn.y = pawn.y + dy;
  pawn.z = pawn.z + dz;
  pawn.rx = pawn.rx + drx;
  pawn.ry = pawn.ry + dry;

  //change coordinates of the world
  //   container.style.transform = `translate(-50%, -50%) rotateX(${
  //     pawn.rx
  //   }deg) rotateY(${-pawn.ry}deg) `;

  world.style.transform = `translateZ(${400}px)
    rotateX(${-pawn.rx}deg)
    rotateY(${-pawn.ry}deg)
    translate3d(${-pawn.x}px, ${-pawn.y}px, ${-pawn.z}px)`;
}

TimerGame = setInterval(update, 10);
