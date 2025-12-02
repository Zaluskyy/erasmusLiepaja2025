const deg = Math.PI / 180;

function player(x, y, z, rx, ry) {
  this.x = x;
  this.y = y;
  this.z = z;
  this.rx = rx;
  this.ry = ry;
}

//variables for movement
// let PressLeft = 0;
// let PressRight = 0;
// let PressForward = 0;
// let PressBack = 0;
// let PressUp = 0;
pressKeys = {
  pressLeft: 0,
  pressRight: 0,
  pressForward: 0,
  pressBack: 0,
  pressUp: 0,
};
const mouseDirection = { x: 0, y: 0 };
// let mouseX = 0;
// let mouseY = 0;

let lock = false;

const container = document.getElementById("container");
container.onclick = () => {
  container.requestPointerLock();
};

//if the key is pressed
document.addEventListener("keydown", (event) => {
  if (event.key == "w") {
    pressKeys.pressForward = 1;
  }
  if (event.key == "s") {
    pressKeys.pressBack = 1;
  }
  if (event.key == "d") {
    pressKeys.pressRight = 1;
  }
  if (event.key == "a") {
    pressKeys.pressLeft = 1;
  }
  if (event.key == "ArrowUp") {
    pressKeys.pressForward = 1;
  }
  if (event.key == "ArrowDown") {
    pressKeys.pressBack = 1;
  }
  if (event.key == "ArrowRight") {
    pressKeys.pressRight = 1;
  }
  if (event.key == "ArrowLeft") {
    pressKeys.pressLeft = 1;
  }
  if (event.key == " ") {
    pressKeys.pressUp = 1;
  }
});

//if the key is released
document.addEventListener("keyup", (event) => {
  if (event.key == "w") {
    pressKeys.pressForward = 0;
  }
  if (event.key == "s") {
    pressKeys.pressBack = 0;
  }
  if (event.key == "d") {
    pressKeys.pressRight = 0;
  }
  if (event.key == "a") {
    pressKeys.pressLeft = 0;
  }
  if (event.key == "ArrowUp") {
    pressKeys.pressForward = 0;
  }
  if (event.key == "ArrowDown") {
    pressKeys.pressBack = 0;
  }
  if (event.key == "ArrowRight") {
    pressKeys.pressRight = 0;
  }
  if (event.key == "ArrowLeft") {
    pressKeys.pressLeft = 0;
  }
  if (event.key == " ") {
    pressKeys.pressUp = 0;
  }
});

//locked mouse listener
document.addEventListener("pointerlockchange", (e) => {
  lock = !lock;
});

document.addEventListener("mousemove", (e) => {
  mouseDirection.x = e.movementX;
  mouseDirection.y = e.movementY;
});

const pawn = new player(0, 0, 0, 0, 0);
const world = document.getElementById("world");

const update = () => {
  //count movement
  dx =
    Math.cos(pawn.ry * deg) * (pressKeys.pressRight - pressKeys.pressLeft) -
    Math.sin(pawn.ry * deg) * (pressKeys.pressBack - pressKeys.pressForward);
  dz = -(
    Math.sin(pawn.ry * deg) * (pressKeys.pressRight - pressKeys.pressLeft) -
    Math.cos(pawn.ry * deg) * (pressKeys.pressBack - pressKeys.pressForward)
  );
  //   dx = pressKeys.pressRight - pressKeys.pressLeft;
  //   dz = pressKeys.pressBack - pressKeys.pressForward;
  dy = -pressKeys.pressUp;
  drx = mouseDirection.y;
  dry = -mouseDirection.x;

  //add movement to the coordinates
  pawn.x = pawn.x + dx;
  pawn.y = pawn.y + dy;
  pawn.z = pawn.z + dz;

  if (lock) {
    pawn.rx = pawn.rx + drx;
    pawn.ry = pawn.ry + dry;
  }

  console.log(drx, dry);

  //change coordinates of the world
  world.style.transform = `
  translateZ(600px)
    rotateX(${pawn.rx}deg)
    rotateY(${pawn.ry}deg)
    translate3d( ${-pawn.x}px,  ${-pawn.y}px,  ${-pawn.z}px)
  `;

  //   requestAnimationFrame(update);

  mouseDirection.x = 0;
  mouseDirection.y = 0;
  //   console.log(pressKeys);
};
update();

setInterval(() => {
  update();
}, 10);
