function player(x, y, z, rx, ry) {
  this.x = x;
  this.y = y;
  this.z = z;
  this.rx = rx;
  this.ry = ry;
}

//variables for movement
let PressLeft = 0;
let PressRight = 0;
let PressForward = 0;
let PressBack = 0;
let PressUp = 0;

//if the key is pressed
document.addEventListener("keydown", (event) => {
  if (event.key == "w") {
    PressForward = 1;
  }
  if (event.key == "s") {
    PressBack = 1;
  }
  if (event.key == "d") {
    PressRight = 1;
  }
  if (event.key == "a") {
    PressLeft = 1;
  }
  if (event.key == " ") {
    PressUp = 1;
  }
});

//if the key is released
document.addEventListener("keyup", (event) => {
  if (event.key == "w") {
    PressForward = 0;
  }
  if (event.key == "s") {
    PressBack = 0;
  }
  if (event.key == "d") {
    PressRight = 0;
  }
  if (event.key == "a") {
    PressLeft = 0;
  }
  if (event.key == " ") {
    PressUp = 0;
  }
});

const pawn = new player(0, 0, 0, 0, 0);
const world = document.getElementById("world");

const update = () => {
  //count movement
  dx = PressRight - PressLeft;
  dz = PressBack - PressForward;
  dy = PressUp;

  //add movement to the coordinates
  pawn.x = pawn.x + dx;
  pawn.y = pawn.y + dy;
  pawn.z = pawn.z + dz;

  //change coordinates of the world
  world.style.transform =
    "translate3d(" + -pawn.x + "px," + -pawn.y + "px," + -pawn.z + "px)";

  requestAnimationFrame(update);
};
update();
