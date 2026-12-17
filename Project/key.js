class Key{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.005;
    this.r = 0;
    this.dr = 0.2;

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("wireframe","true");
    this.obj.setAttribute("scale",{x:0.3,y:0.3,z:0.3});
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z})
    
    this.obj.addEventListener("click",()=>{
      this.obj.setAttribute("opacity",0);
      this.collected = true;
      this.obj.object3D.position.y = -100;
    })
    let body = document.createElement("a-box");
    body.setAttribute("color","yellow");
    body.setAttribute("position",{x:1.5,y:0,z:0})
    body.setAttribute("scale",{x:2,y:0.3,z:0.4});
    this.obj.append(body);
    
    let teeth = document.createElement("a-box");
    teeth.setAttribute("color","yellow");
    teeth.setAttribute("position",{x:2.25,y:-0.35,z:0});
    teeth.setAttribute("rotation",{x:0,y:90,z:90});
    teeth.setAttribute("scale",{x:0.4,y:0.4,z:0.2});
    this.obj.append(teeth);
    
    let teeth2 = document.createElement("a-box");
    teeth2.setAttribute("color","yellow");
    teeth2.setAttribute("position",{x:1.85,y:-0.35,z:0});
    teeth2.setAttribute("rotation",{x:0,y:90,z:90});
    teeth2.setAttribute("scale",{x:0.4,y:0.4,z:0.2});
    this.obj.append(teeth2);

    let ring = document.createElement("a-torus");
    ring.setAttribute("color","yellow");
    ring.setAttribute("scale",{x:0.6,y:0.6,z:0.6});
    ring.setAttribute("position",{x:0,y:0,z:0});
    this.obj.append(ring);

    scene.append(this.obj);
  }

  float(){
    this.y += this.dy;
    this.r += this.dr;

    if((this.y < 0.5 || this.y > 1) && this.collected != true){
      this.dy = -this.dy;
    }

    this.obj.setAttribute("rotation",{x:0,y:this.r,z:0});
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});

    if(this.collected){
      this.obj.setAttribute("position",{x:-10,y:-10,z:-10});
    }
  }
}