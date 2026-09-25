let player = {
    "people": {
        jackBlack: false
    },
    things: {
        news: false,
        rightSideRoad: "false",
        key: false 
    }
};

let storedData = localStorage.getItem("playerData");
if(storedData){
    player = JSON.parse(storedData);
}

function saveGame(){
    localStorage.setItem('playerData', JSON.stringify(player));
}

function goBack() {
    saveGame();
    setTimeout(function () {
        window.location.href = "road.html";
    }, 1000);

}

function goOn(){
    saveGame();
    setTimeout(function () {
        window.location.href = "inCave.html";
    }, 1600);
}

window.addEventListener("load", (event) => {
    console.log(player.things.rightSideRoad)
  });