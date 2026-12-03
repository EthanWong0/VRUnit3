class Dude{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;

    
    this.obj = dudeTemplate.cloneNode(true);
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
      this.obj.addEventListener("click",()=>{
      this.s= true;
    })

    scene.append(this.obj);
  }
  sink(){
    if(this.s){ 
    this.boom = document.createElement("a-sphere");
    this.boom.setAttribute("color","yellow")
    this.boom.setAttribute("position",{x:this.x,y:this.y,z:this.z})
    scene.append(this.boom)
    }
  }
}