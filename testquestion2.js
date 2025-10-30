let pokemons = ["Pikachu","Raichu","Bulbasaur","Mewtwo","Charizard"];
let yPos;
let add=0;

function setup(){
    createCanvas(200, 300);
    background(0);
    fill("pink");

    yPos = 100;
    textSize(20);
    textAlign(CENTER,CENTER);
    for (let sdiybt = 1; sdiybt < 6; sdiybt++) {
        text(pokemons[add],100,yPos);
        yPos=yPos+35;
        add=add+1
    }
}
