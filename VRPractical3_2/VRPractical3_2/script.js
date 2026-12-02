let scene;
let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
 let snowflake = [];
 let rocket = [];
window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  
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
      
  loop();
})

function loop(){
    for(let rockets of rocket){
      rockets.launch();
    }
  window.requestAnimationFrame(loop);
}