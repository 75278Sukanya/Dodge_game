 let gameOver=false;
 let gameStarted=false;
    let score=0;
    let speed=2;
    let backgroundMusic=new Audio("bg_music.wav")
    let hitSound=new Audio("hit.wav");
    backgroundMusic.volume=0.3;
    backgroundMusic.loop=true;
console.log("GAME STARTED");

// get player
let player = document.getElementById("player");
let img = document.getElementById("charImg");
// position
let position = 130;
 let highScore = localStorage.getItem("highScore") || 0;
 document.getElementById("highScore").innerText=highScore;
// key event
window.addEventListener("keydown", function(e) {
  console.log("KEY:", e.key);
    if (!gameStarted) return;
  if (e.key === "ArrowLeft" && position > 0) {
    position -= 20;
     player.style.left = position + "px";
    img.src="move_char.png";
    img.style.transform="scaleX(1)";
  }

  if (e.key === "ArrowRight" && position < 250) {
    position += 20;
     player.style.left = position + "px";
    img.src="move_char.png";
    img.style.transform="scaleX(-1)";
  }

  player.style.left = position + "px";
});

window.addEventListener("keyup",function(){
  img.src="character.png";
})

function createObstacle(){
     console.log("FUNCTION RUNNING");
  let obstacle= document.createElement("div");
obstacle.style.height="40px";
obstacle.style.width="40px";
obstacle.style.background="red";
obstacle.style.position = "absolute";
obstacle.style.border = "2px solid white";
obstacle.style.top="0px";
obstacle.style.border = "2px solid white";
obstacle.style.left=Math.random()*260+"px";
// obstacle.style.left = Math.floor(Math.random() * 260) + "px";


document.getElementById("gameArea").appendChild(obstacle);

let fall=setInterval(()=>{

    let top=parseInt(obstacle.style.top) || 0;
    obstacle.style.top=top+speed+"px";
    let obstacleRect=obstacle.getBoundingClientRect();
    let playerRect=player.getBoundingClientRect();

    if(!gameOver && playerRect.left<obstacleRect.right&&
        playerRect.right>obstacleRect.left &&
        playerRect.top<obstacleRect.bottom &&
        playerRect.bottom>obstacleRect.top

    ){ 
         hitSound.play();
         backgroundMusic.pause();
        if(score>highScore){
      localStorage.setItem("highScore",score);
    }
        gameOver=true;
    alert("Game Over");
    // location.reload();
    document.body.innerHTML="<h1>GAME OVER</h1>";
    setTimeout(()=>{
        location.reload();
    },1000)
    
    }

    if(top>550){
        score++;
         if(score%5===0){
          speed+=1;
        }
        document.getElementById("score").innerText = score;
        obstacle.remove();
        clearInterval(fall);
    }
    
    
},50)

}
function startGame(){
    document.getElementById("startScreen").style.display="none";
  document.getElementById("gameArea").style.display="block";
   backgroundMusic.play();
   gameStarted=true;
  setInterval(createObstacle,2000);
}
