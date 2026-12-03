let scene, dudeTemplate;
let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
 let snowflake = [];
 let rocket = [];
 let dudens = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  dudeTemplate = document.querySelector("#dudeTemplate");

  for(let i = 0; i < 100; i ++){
   let x = rnd(-20,20);
   let z = rnd(-20,20);
   let y = rnd(0,20);
   let sn = new Snowflake(x,y,z);
   snowflake.push(sn);
  }

   for(let i = 0; i < 20; i++){
    let rockets = new Rocket(rnd(-20,20),2, rnd(-20,20));
    rocket.push(rockets);
  }

  for(let x = 0; x < 15; x += 1){
      let dudes = new Dude(rnd(-15,15), 1, rnd(-15,15));
      dudens.push(dudes);
  }

  loop();
})

function loop(){
    for(let rockets of rocket){
      rockets.launch();
    }

    for(let dudes of dudens){
      dudes.sink();
    }
  window.requestAnimationFrame(loop);
}