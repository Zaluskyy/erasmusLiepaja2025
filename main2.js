//world constant
const deg = Math.PI / 180;

const GRAVITY = 1.2; // Przyspieszenie grawitacyjne (jak szybko gracz spada)
const JUMP_VELOCITY = 20; // Prędkość początkowa skoku
const GROUND_Y = 0;

let mute = true;

const startGameVoice = new Audio("./sound/startgame.mp3");
const instructionVoice = new Audio("./sound/instruction.mp3");
const backVoice = new Audio("./sound/back.mp3");
const fastKurwaVoice = new Audio("./sound/fastKurwa.mp3");
const forwardVoice = new Audio("./sound/forward.mp3");
const jumpVoice = new Audio("./sound/jump.mp3");
const leftVoice = new Audio("./sound/left.mp3");
const rightVoice = new Audio("./sound/right.mp3");

const voice = {
  startGameVoice,
  instructionVoice,
  fastKurwaVoice,
  forwardVoice,
  backVoice,
  leftVoice,
  jumpVoice,
  rightVoice,
};

const handleMute = () => {
  console.log("mute function");
  console.log(mute);
  Object.values(voice).forEach((item) => {
    if (mute) {
      item.volume = 0;
    } else {
      item.volume = 1;
    }
  });
  mute = mute ? false : true;
};
handleMute();

forwardVoice.loop = true;
backVoice.loop = true;
leftVoice.loop = true;
rightVoice.loop = true;
jumpVoice.loop = true;
fastKurwaVoice.loop = true;

startGameVoice.load();
instructionVoice.load();
backVoice.load();
fastKurwaVoice.load();
jumpVoice.load();
leftVoice.load();
rightVoice.load();
forwardVoice.load();

function Player(x, y, z, rx, ry) {
  this.x = x;
  this.y = y;
  this.z = z;
  this.rx = rx;
  this.ry = ry;
  this.vy = 0; // Prędkość pionowa (Vertical Velocity)
  this.isGrounded = true; // Czy gracz jest na ziemi
}

const world = document.getElementById("world");
const landscape = document.getElementById("landscape");
const container = document.getElementById("container");
const menu = document.getElementById("menu");
const instruction = document.getElementById("instruction");
const menuBtn = document.getElementById("startBtn");
const playText = document.getElementById("playText");
const instructionText = document.getElementById("instructionText");

let menuToggle = 0;

instruction.addEventListener("click", () => {
  instructionVoice.currentTime = 0;
  instructionVoice.play();
  if (menuToggle == 0) {
    playText.style.display = "none";
    instructionText.style.display = "flex";
    menuToggle = 1;
  } else {
    playText.style.display = "block";
    instructionText.style.display = "none";
    menuToggle = 0;
  }
});

menuBtn.addEventListener("click", () => {
  startGameVoice.currentTime = 0;
  console.log("sound");
  // startGameVoice.volume = 1;
  startGameVoice.play();
  menu.style.display = "none";
  world.style.display = "block";
  // landscape.style.display = "block";
  container.requestPointerLock();
});

const centerWidth = container.offsetWidth / 2;
const centerHeight = container.offsetHeight / 2;

const zeroX = -250;
const endX = 1750;
const centerX = 796;

const zeroZ = -1000;
const endZ = 1000;
const centerZ = -50;

const walls = [
  [0, 400, -1000, 0, 0, 0, 2000, 500, "image/wall.jpg"],
  [0, 400, 1000, 0, 0, 0, 2000, 500, "image/wall.jpg"],
  [1000, 400, 0, 0, 90, 0, 2000, 500, "image/wall.jpg"],
  [-1000, 400, 0, 0, 90, 0, 2000, 500, "image/wall.jpg"],
];

const floor = [[0, -100, 0, 90, 0, 0, 2000, 2000, "image/floor.jpg"]];

const door = [
  [centerWidth * 2 * 0.9, 400, -1000, 0, 0, 0, 236, 500, "image/door.jpg"],
];

const maze = [
  [centerX - 200, 400, 750, 0, 90, 0, 500, 500, "#3152adff"],
  [centerX - 450, 400, 500, 0, 0, 0, 500, 500, "#3152adff"],
  [zeroX + 470, 400, endZ - 380, 0, 90, 0, 250, 500, "#3152adff"],

  [centerX + 200, 400, 750, 0, 90, 0, 500, 500, "#991471ff"],
];

const coins = [
  // [zeroX + 200, 800, 0, 0, 0, 0, 60, 60, "#ffee00ff"],
  [zeroX + 250, 600, 400, 0, 0, 0, 60, 60, "#ffee00ff", "circle"],
  [600, 600, 0, 0, 0, 0, 60, 60, "#ffee00ff", "circle"],
  [endX - 300, 600, 300, 0, 0, 0, 60, 60, "#ffee00ff", "circle"],
];

const map = [...walls, ...floor, ...door, ...maze, ...coins];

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
    if (item[9] == "circle") {
      square.style.borderRadius = "50%";
      square.setAttribute("id", "circle");
    }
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

const circle = document.querySelectorAll(".circle");

document.addEventListener("keydown", (event) => {
  // --- Klawisze ruchu (Looping Voices) ---

  if (event.key == "w" || event.key == "W") {
    pressedKey.forward = 1;
    if (forwardVoice.paused) {
      forwardVoice
        .play()
        .catch((e) => console.error("Błąd odtwarzania forwardVoice:", e));
    }
  }

  if (event.key == "s" || event.key == "S") {
    pressedKey.back = 1;
    if (backVoice.paused) {
      backVoice
        .play()
        .catch((e) => console.error("Błąd odtwarzania backVoice:", e));
    }
  }

  if (event.key == "d" || event.key == "D") {
    pressedKey.right = 1;
    if (rightVoice.paused) {
      rightVoice
        .play()
        .catch((e) => console.error("Błąd odtwarzania rightVoice:", e));
    }
  }

  if (event.key == "a" || event.key == "A") {
    pressedKey.left = 1;
    if (leftVoice.paused) {
      leftVoice
        .play()
        .catch((e) => console.error("Błąd odtwarzania leftVoice:", e));
    }
  }

  // --- Klawisz Skoku (Jednorazowy Dźwięk) ---

  if (event.key == " ") {
    pressedKey.up = 1;
    // Skok jest jednorazowy: resetujemy i odtwarzamy za każdym razem
    jumpVoice.currentTime = 0;
    jumpVoice
      .play()
      .catch((e) => console.error("Błąd odtwarzania jumpVoice:", e));
  }

  // --- Klawisz Sprintu (Looping Voice) ---

  if (event.key == "Shift") {
    pressedKey.shift = 1;
    if (fastKurwaVoice.paused) {
      fastKurwaVoice
        .play()
        .catch((e) => console.error("Błąd odtwarzania fastKurwaVoice:", e));
    }
  }
});

//if the key is released
document.addEventListener("keyup", (event) => {
  // --- Klawisze ruchu (Zatrzymanie i Reset) ---

  if (event.key == "w" || event.key == "W") {
    pressedKey.forward = 0;
    forwardVoice.pause();
    forwardVoice.currentTime = 0;
  }

  if (event.key == "s" || event.key == "S") {
    pressedKey.back = 0;
    backVoice.pause();
    backVoice.currentTime = 0;
  }

  if (event.key == "d" || event.key == "D") {
    pressedKey.right = 0;
    rightVoice.pause();
    rightVoice.currentTime = 0;
  }

  if (event.key == "a" || event.key == "A") {
    pressedKey.left = 0;
    leftVoice.pause();
    leftVoice.currentTime = 0;
  }

  // --- Klawisz Skoku (Nie wymaga zatrzymania - jest jednorazowy) ---

  if (event.key == " ") {
    pressedKey.up = 0;
    jumpVoice.pause();
    jumpVoice.currentTime = 0;
    // Dźwięk skoku naturalnie się kończy, więc nie wymaga .pause()
  }

  // --- Klawisz Sprintu (Zatrzymanie i Reset) ---

  if (event.key == "Shift") {
    pressedKey.shift = 0;
    fastKurwaVoice.pause();
    fastKurwaVoice.currentTime = 0;
  }

  if (event.key == "m" || event.key == "M") {
    handleMute();
  }
});

// document.addEventListener("keydown", (event) => {
//   if (event.key == "w" || event.key == "W") {
//     pressedKey.forward = 1;
//     if (forwardVoice.paused) {
//       forwardVoice
//         .play()
//         .catch((e) => console.error("Błąd odtwarzania forwardVoice:", e));
//     }
//   }
//   if (event.key == "s" || event.key == "S") {
//     pressedKey.back = 1;
//   }
//   if (event.key == "d" || event.key == "D") {
//     pressedKey.right = 1;
//   }
//   if (event.key == "a" || event.key == "A") {
//     pressedKey.left = 1;
//   }
//   if (event.key == " ") {
//     pressedKey.up = 1;
//   }
//   if (event.key == "Shift") {
//     pressedKey.shift = 1;
//   }
// });

//if the key is released
// document.addEventListener("keyup", (event) => {
//   if (event.key == "w" || event.key == "W") {
//     pressedKey.forward = 0;
//     forwardVoice.pause();
//     forwardVoice.currentTime = 0;
//   }
//   if (event.key == "s" || event.key == "S") {
//     pressedKey.back = 0;
//   }
//   if (event.key == "d" || event.key == "D") {
//     pressedKey.right = 0;
//   }
//   if (event.key == "a" || event.key == "A") {
//     pressedKey.left = 0;
//   }
//   if (event.key == " ") {
//     pressedKey.up = 0;
//   }
//   if (event.key == "Shift") {
//     pressedKey.shift = 0;
//   }
// });

//mouse movement listener
document.addEventListener("mousemove", (event) => {
  mouse.x = event.movementX;
  mouse.y = event.movementY;
});
const itemCollectDetector = (coins) => {
  coins.forEach((item, index) => {
    // Obliczenie kwadratu odległości między graczem a monetą
    let r_squared =
      (item[0] - pawn.x) ** 2 +
      (item[1] - pawn.y) ** 2 +
      (item[2] - pawn.z) ** 2;

    // Używamy większej tolerancji na zbieranie (r1)
    let r1 = (item[6] * 1.5) ** 2; // Zwiększenie tolerancji kolizji

    if (r_squared < r1) {
      // ZMIANA: Używamy poprawnie sformułowanego ID: "coins0", "coins1", "coins2"...
      const el = document.getElementById(`coins${index}`);

      if (el) {
        console.log(`Moneta ${index} zebrana!`);
        el.remove(); // Usuń element DOM
      }
    }
  });
};

const pawn = new Player(0, 0, 0, 0, 0);
let circleAngle = 0;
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
  // 1. Sprawdzenie skoku
  if (pressedKey.up && pawn.isGrounded) {
    pawn.vy = JUMP_VELOCITY; // Nadanie prędkości początkowej
    pawn.isGrounded = false;
  }

  if (!pawn.isGrounded) {
    pawn.vy -= GRAVITY; // Zmniejsz prędkość pionową (symulacja grawitacji)
  }

  pawn.y -= pawn.vy;

  if (pawn.y > GROUND_Y) {
    pawn.y = GROUND_Y; // Ograniczenie pozycji (stoi na ziemi)
    pawn.vy = 0; // Zerowanie prędkości pionowej
    pawn.isGrounded = true; // Gracz jest na ziemi
  }
  drx = mouse.y / 4;
  dry = -mouse.x / 4;
  mouse.y = mouse.x = 0;

  pawn.x = pawn.x + dx;
  pawn.z = pawn.z + dz;
  pawn.rx = pawn.rx + drx;
  pawn.ry = pawn.ry + dry;

  // change coordinates of the world
  // container.style.transform = `translate(-50%, -50%) rotateX(${
  //   pawn.rx
  // }deg) rotateY(${-pawn.ry}deg) `;

  // circleAngle += 1;
  // circle.forEach((item) => {
  //   item.style.transform = `rotateY(${circleAngle}deg)`;
  // });

  itemCollectDetector(coins);

  landscape.style.transform = `rotateY(${-pawn.ry}deg)`;

  world.style.transform = `translateZ(${600}px)
    rotateX(${-pawn.rx}deg)
    rotateY(${-pawn.ry}deg)
    translate3d(${-pawn.x}px, ${-pawn.y}px, ${-pawn.z}px)`;
}

TimerGame = setInterval(update, 10);

// window.addEventListener("blur", clearKeys);

// console.log(pressedKey.up);
