//world constant
const deg = Math.PI / 180;

function Player(x, y, z, rx, ry) {
  this.x = x;
  this.y = y;
  this.z = z;
  this.rx = rx;
  this.ry = ry;
}

const world = document.getElementById("world");
const container = document.getElementById("container");

const centerWidth = container.offsetWidth / 2;
const centerHeight = container.offsetHeight / 2;

const map = [
  //walls
  [0, 400, -1000, 0, 0, 0, 2000, 500, "image/wall.jpg"],
  [0, 400, 1000, 0, 0, 0, 2000, 500, "image/wall.jpg"],
  [1000, 400, 0, 0, 90, 0, 2000, 500, "image/wall.jpg"],
  [-1000, 400, 0, 0, 90, 0, 2000, 500, "image/wall.jpg"],

  //floor
  [0, -100, 0, 90, 0, 0, 2000, 2000, "image/floor.jpg"],

  //door
  [centerWidth * 2 * 0.9, 400, -1000, 0, 0, 0, 236, 500, "image/door.jpg"],
];

map.forEach((item) => {
  // console.log(item);
  item[0] = item[0] - centerWidth;
  item[1] = item[1] - centerHeight;
});
// console.log(map);

const makeGround = () => {
  map.forEach((item, index) => {
    const square = document.createElement("div");
    square.classList.add("square");
    square.id = `square ${index}`;
    square.style.transform = `
    translate3d(${item[0]}px, ${item[1]}px, ${item[2]}px)
                              rotateX(${item[3]}deg)
                              rotateY(${item[4]}deg)
                              rotateZ(${item[5]}deg)
                              `;
    square.style.width = `${item[6]}px`;
    square.style.height = `${item[7]}px`;
    if (item[8].charAt(0) === "#") {
      //wtedy kolor\
      square.style.background = item[8];
    } else {
      square.style.backgroundImage = `url(${item[8]})`;
    }

    if (index === 5) {
      square.style.backgroundSize = "100% 100%"; // rozciąga obraz
      square.style.backgroundRepeat = "no-repeat"; // nie powtarza
    }

    world.appendChild(square);
  });
  // const square = document.createElement("div");
  // square.classList.add("square");
};
makeGround();

const pressedKey = {
  left: 0,
  right: 0,
  forward: 0,
  back: 0,
  up: 0,
  shift: 0,
};
const mouse = { x: 0, y: 0 };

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
    pressedKey.up = 1;
  }
  if (event.key == "Shift") {
    pressedKey.shift = 1;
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
    pressedKey.up = 0;
  }
  if (event.key == "Shift") {
    pressedKey.shift = 0;
  }
});

//mouse movement listener
document.addEventListener("mousemove", (event) => {
  mouse.x = event.movementX;
  mouse.y = event.movementY;
});

const pawn = new Player(0, 0, 0, 0, 0);

container.onclick = () => {
  container.requestPointerLock();
};

function update() {
  // console.log(pressedKey.shift);

  const baseSpeed = 5;
  const sprintSpeed = 10;
  const currentSpeed = pressedKey.shift ? sprintSpeed : baseSpeed;

  const moveX = pressedKey.right - pressedKey.left; // 1 lub -1 dla ruchu na boki
  const moveZ = pressedKey.forward - pressedKey.back;

  dx =
    (Math.cos(pawn.ry * deg) * moveX - Math.sin(pawn.ry * deg) * moveZ) *
    currentSpeed;
  dz =
    (-Math.sin(pawn.ry * deg) * moveX - Math.cos(pawn.ry * deg) * moveZ) *
    currentSpeed;

  // const speed = pressedKey.shift && pressedKey.forward ? 5 : 1;
  //count movement
  // dx =
  //   Math.cos(pawn.ry * deg) * (pressedKey.right - pressedKey.left) -
  //   Math.sin(pawn.ry * deg) * (pressedKey.forward - pressedKey.back) * speed;
  // dz =
  //   -Math.sin(pawn.ry * deg) * (pressedKey.right - pressedKey.left) -
  //   Math.cos(pawn.ry * deg) * (pressedKey.forward - pressedKey.back) * speed;
  //dx = PressRight - PressLeft;
  //dz = - (PressForward - PressBack);
  dy = -pressedKey.up;
  drx = mouse.y / 4;
  dry = -mouse.x / 4;
  mouse.y = mouse.x = 0;

  //add movement to the coordinates
  pawn.x = pawn.x + dx;
  pawn.y = pawn.y + dy;
  pawn.z = pawn.z + dz;
  pawn.rx = pawn.rx + drx;
  pawn.ry = pawn.ry + dry;

  //change coordinates of the world
  // container.style.transform = `translate(-50%, -50%) rotateX(${
  //   pawn.rx
  // }deg) rotateY(${-pawn.ry}deg) `;

  world.style.transform = `translateZ(${400}px)
    rotateX(${-pawn.rx}deg)
    rotateY(${-pawn.ry}deg)
    translate3d(${-pawn.x}px, ${-pawn.y}px, ${-pawn.z}px)`;
}

TimerGame = setInterval(update, 10);

// window.addEventListener("blur", clearKeys);
