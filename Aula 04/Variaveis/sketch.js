//declaração
var x, y, incrementoX, incrementoY;

//let x, y; definição de variável local

function setup() {
  createCanvas(400, 400);
  background(0);
  stroke('white');
  strokeWeight(20);
  x = 1; // inicialização da variável
  y = 200;
  incrementoX = 2.3;
  incrementoY = 2.5;
}
// operações aritméticas: - + * / %
function draw() {
  background(0);
  point(x,y);
  /*
  x++; // valor atual + 1
  x = x + 1.5;
  */
  x += incrementoX;
  y += incrementoY;
  
  if(x >= width){
    incrementoX = incrementoX * -1;  
  } 
  else if(x <= 0){
    incrementoX = incrementoX * -1; 
  }
  
  if(y >= height){
    incrementoY = incrementoY * -1;  
  } 
  else if(y <= 0){
    incrementoY = incrementoY * -1; 
  }
  /*
  if(condição){
     //comandos
  }
  */
  //print(width);
  //print(height);
  
  //print(x);
}