class Dude{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.r = 0.1;
    this.dr = 0.01;

    
    this.obj = dudeTemplate.cloneNode(true);
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
      this.obj.addEventListener("click",()=>{
      this.sink = true;
    })

    scene.append(this.obj);
  }
  sink(){
    if(this.sink){ 
    this.y -= this.dr;
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z})
    
    }
  }
}