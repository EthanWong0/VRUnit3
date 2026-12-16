class Spike{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.01;
    
    this.obj = document.createElement("a-cone");
    this.obj.setAttribute("color","gray");
    this.obj.setAttribute("radius",0.5);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    this.obj.setAttribute("scale",{x:0.3,y:1,z:0.3});
    scene.append(this.obj);

    
  }
  move(){
    this.y += this.dy;
    if(this.y > 0.5 || this.y < -0.5){
      this.dy = -this.dy
    }
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z})
  }
}