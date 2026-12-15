class Wall{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;
    this.dy = 0.01;

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("color","red");
    this.obj.setAttribute("opacity",0.2);
    this.obj.setAttribute("position",{x:x,y:y,z:z})
    this.obj.setAttribute("scale",{x:1,y:1,z:1});
    scene.append(this.obj);
    
   
  }
  sink(){
    if(this.sinkable){
      this.obj.setAttribute("color","blue");
    }
    if(this.sinking){
      this.y -= this.dy;
      this.obj.setAttribute("position",{x:x,y:y,z:z})
    }
  }
}