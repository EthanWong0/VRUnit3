let sWalls = [], keys = [], spikes = [], gates = [];
let maze = [
  "xxxxxxxxxxxxxxxxxxxxxx",
  "--------xx---------xxx",
  "xxxxxxs----sxxxxxs---x",
  "x-xxxxx--xxxxsxxxxx--x",
  "x---x-x--x--------x--x",
  "xxxbx-x--x-xssxxxxx-xx",
  "xsx-x-x--x-x--x------x",
  "x-x-x---xs---xx--xxx-x",
  "x-x-xxx--x-x----xs---x",
  "x-x-xxx-xx-xxxx-xxxxxx",
  "x--k-----------------g",
  "xxxxxxxxxxxxxxxxxxxxxx",
];

/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene, camera;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  for(let r = 0; r < maze.length; r++){
    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Wall(c,1,r)
      }
      else if(cols[c] == "b"){
        let sw = new SWall(c,1,r);
        sWalls.push(sw);
      }
      else if(cols[c] == "s"){
        let s = new Spike(c,-0.5,r);
        spikes.push(s);
      }else if(cols[c]=="k"){
        let key = new Key(c,1,r);
        keys.push(key);
      }else if(cols[c]=="g"){
        let g = new gate(c,1,r);
        gates.push(g);
      }
      }
    }

    loop();
  })
  
    function loop(){
    for(sw of sWalls){
      sw.sink();
    }
    
    for(s of spikes){
      s.move();
    }

    for(key of keys){
      key.float();
      if(key.collected){
        for(g of gates){
          g.sink();
        }
      }
    }

  window.requestAnimationFrame(loop);
}
function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}