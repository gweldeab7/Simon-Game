var buttonColors = ["green", "red", "yellow", "blue"];

var gamePatter=[];
 

function nextSequence(){
    var randomNumber = Math.floor(Math.random()*4);
    return randomNumber;
}

var randomColor = buttonColors[nextSequence()];
gamePatter.push(randomColor);

$("."+randomColor).fadeOut(100).fadeIn(100);