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


function saveGame(){
  localStorage.setItem('playerData', JSON.stringify(player));
}

function delayedRedirect() {
  saveGame();
    // _______________copied from online__________________ // 
    setTimeout(function () {
      window.location.href = "startingRoom.html";
  }, 1000);
  // _________________________________________ // 
}