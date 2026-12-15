class SWall{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;
    this.dy = 0.01;

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("color","blue");
    this.obj.setAttribute("opacity",0.2);
    this.obj.setAttribute("position",{x:x,y:y,z:z})
    this.obj.setAttribute("scale",{x:1,y:1,z:1});

    this.obj.addEventListener("click",(){

    })
    scene.append(this.obj);
    
   
  }
  sink(){
    if(this.sinking){
      this.y -= this.dy;
      this.obj.setAttribute("position",{x:x,y:y,z:z})
    }
  }
}