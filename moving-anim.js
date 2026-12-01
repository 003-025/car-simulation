// Your alert test trick first
let car = document.querySelector(".boxx-car");

car.addEventListener("click", function() {

  // BEEP horn - no file needed
  let sound = new (window.AudioContext || window.webkitAudioContext)();
  let horn = sound.createOscillator();
  horn.connect(sound.destination);
  horn.start();
  horn.stop(sound.currentTime + 0.4); // beep for 0.4s
});

// Stop the car when you click the road = BRAKE
let road = document.querySelector(".road");
road.addEventListener("click", function() {
  car.style.animationPlayState = "paused";
});

// Click again to drive again = START
car.addEventListener("dblclick", function() {
  car.style.animationPlayState = "running";
});