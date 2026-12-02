class Dude{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.boom = false;
    this.r = 0.01;

    //Challenge 1: Add delta variables in order to make the dude walk forward on the z axis and jump up and down on the y axis.
    
    this.obj = dudeTemplate.cloneNode(true);
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});

    let explosion = document.createElement("a-sphere");
    explosion.setAttribute("color","yellow");
    explosion.setAttribute("opacity",0);

    scene.append(this.obj);
  }
  exlpode(){
    this.obj.setAttribute("opacity",1);
  }
}