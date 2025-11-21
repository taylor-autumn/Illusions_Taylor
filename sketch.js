let pupil;
let DressLeft;
let DressRight;
let lerpModeDecide=1;
let fromA="#0028FF";
let toA="#FFD700";
let fromB="#000000";
let toB="#FFFFFF";
let lerpAmount=0;
let lerpGrowth=0.02;
let lerpLoop=1;
let normalModeColor="#FFD700";
let lerpModeColor="#0028FF";
let normalModeStatus="On";
let lerpModeStatus="Off";
let modeTextColorA="#0028FF";
let modeTextColorB="#FFD700";


//colors if choosing to do fade mode

function setup() {
  createCanvas(600, 400);
  DressLeft=new dressForm(toB, toA);
  DressRight= new dressForm(fromA, fromB);
// start of game should be left is toB and toA and right it
  //fromA to fromB
}

function draw() {
  background(35,35,35);
  

  let lerpModeOn= lerpModeDecide %2 ===0;
  
  if (lerpModeOn){
    lerpAmount+=lerpGrowth * lerpLoop;
    if (lerpAmount>=1 || lerpAmount<=0){
      lerpLoop*=-1;
      lerpAmount=constrain(lerpAmount,0,1);
    }
  }else{
    if (lerpAmount>0){
      lerpAmount-= lerpGrowth;
      lerpAmount=constrain(lerpAmount,0,1);
    }
  }
  
  if (lerpModeOn||(lerpAmount>0)) {
    let leftFill1=lerpColor(color(toA),color(fromA),lerpAmount);
    let leftFill2=lerpColor(color(toB),color(fromB),lerpAmount);
  
    let rightFill1=lerpColor(color(fromA),color(toA),lerpAmount);
    let rightFill2=lerpColor(color(fromB),color(toB), lerpAmount);
    
    DressLeft.fillColor1=leftFill1;
    DressLeft.fillColor2=leftFill2;
    DressRight.fillColor1=rightFill1;
    DressRight.fillColor2=rightFill2;
    
    lerpModeColor="#FFD700";
    normalModeColor="#0028FF";
    
    normalModeStatus="Off";
    lerpModeStatus="On";
    modeTextColorA="#FFD700";
    modeTextColorB="#0028FF";
    
  }else{
    print("LERP OFF");
    DressLeft.fillColor1=toB;
    DressLeft.fillColor2=toA;
    DressRight.fillColor1=fromA;
    DressRight.fillColor2=fromB;
    
    lerpModeColor="#0028FF";
    normalModeColor="#FFD700";
    
    normalModeStatus="On";
    lerpModeStatus="Off";
    modeTextColorB="#FFD700";
    modeTextColorA="#0028FF";
    
  }
  
  DressLeft.display();
  
  push();
  translate(width,0);
  scale(-1,1);
  DressRight.display();
  pop();
  
  if (lerpModeOn!=true){
    push();
    blendMode(DIFFERENCE);
    noStroke();
    fill(255);
    circle(mouseX,mouseY,170);
    pop();
  }
  
  //eye
  fill(255);
  ellipse(300,200,200,100);
  fill("red");
  circle(300,200,100);
  fill(0);
  if (mouseX<=200){
    pupil = circle(275,200,50);
  }else if(mouseX>=201 && mouseX<=399){
    pupil = circle(300,200,50);
  }else if(mouseX>=400){
    pupil = circle(325,200,50);
  }
  
  //mode squares
  push();
  fill(normalModeColor);
  rect(210,70,180,50,3);
  fill(lerpModeColor);
  rect(210,280,180,50,3);
  pop();
  //mode text
  push();
  textSize(18);
  fill(modeTextColorA);
  text("Difference Mode: "+normalModeStatus,215,100);
  fill(modeTextColorB);
  text("Lerp Mode: "+lerpModeStatus,237,310);
  pop();
  //Directions
  push();
  textSize(23);
  fill(255);
  text("Wow! It's the Striped Dress Illusion!",125,40);
  text("Press Space to Switch between",125,360);
  text("Viewing Modes!",213,387);
  pop();
}

function keyPressed(){
  if (key === " "){
    lerpModeDecide+=1;
  }
}

class dressForm{
  constructor(fillColor1,fillColor2){
    this.fillColor1=fillColor1;
    this.fillColor2=fillColor2;
  }
  display(){
      push();
    noStroke();
    fill(this.fillColor1);
    //top black/gold
    quad(-1,20,20,30,100,20,100,53);
    quad(-1,20,-1,60,27,70,100,53);
    //second black/gold
    quad(-1,105,27,120,90,90,75,150);
    triangle(-1,105,75,150,-1,150);
    //third black/gold
    triangle(-1,188,92,188,110,232);
    triangle(110,232,-1,232,-1,188);
    //fourth black/gold little stripes
    rect(-1,242.5,112,10,1);
    rect(-1,262.5,112,10,1);
    rect(-1,282.5,112,10,1);
    //final black/gold piece
    triangle(-1,300,111,300,95,348);
    triangle(-1,300,95,348,-1,348);
    rect(-1,356,97,10,1);
    //fill("#B8BC15");
    fill(this.fillColor2);
    //first blue/white
    quad(-1,60,27,70,100,53,90,90);
    quad(-1,60,-1,105,27,120,90,90);
    //second blue/white
    triangle(-1,150,75,150,92,188);
    triangle(92,188,-1,188,-1,150);
    //third blue/white, little stripes
    rect(-1,232.5,112,10,1);
    rect(-1,252.5,112,10,1);
    rect(-1,272.5,112,10,1);
    rect(-1,292.5,112,10,1);
    //final little blue/white stripe
    rect(-1,346,97,10,1);
    pop();
    }
  }