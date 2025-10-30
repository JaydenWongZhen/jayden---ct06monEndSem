let velocity = 1;
let xpos = 200;
// important variables
function setup() {
    createCanvas(400,400);
    background(200);
//starter code
}

function draw() {
    background(200);
    fill('limegreen');
circle(xpos,height/2,25);
//the circle
xpos=xpos+velocity;
if (xpos === width-12) {
    velocity=velocity*-1;
}
//le bounce left
if (xpos === 12) {
    velocity=velocity*-1;
}
}
//le bounce right