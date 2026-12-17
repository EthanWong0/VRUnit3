class gate{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;
    this.dy = 0.01;
    this.sinking = false;
    
    this.obj = document.createElement("a-box");
    this.obj.setAttribute("color","yellow");
    this.obj.setAttribute("opacity",0.2);
    this.obj.setAttribute("position",{x:x,y:y,z:z})
    this.obj.setAttribute("scale",{x:1,y:1,z:1});

    this.obj.addEventListener("click",()=>{
      this.sinking = true;
    })
    scene.append(this.obj);
    
   
  }
  sink(){
    if(this.sinking){
      this.y -= this.dy;
      this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z})
    }
  }
}