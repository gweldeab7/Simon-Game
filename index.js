var buttonColors = ["green", "red", "yellow", "blue"];

var gamePattern = [];
var level = 0;
var isGameStarted=false;
var userClickedPattern = [];
$("h1").text("Press any key to start.");
function nextSequence() {
  
 
  var randomNumber = Math.floor(Math.random() * 4);
  var randomColor = buttonColors[randomNumber];
  gamePattern.push(randomColor);

  $("#" + randomColor)
    .fadeOut(100)
    .fadeIn(100);
}


function playSound(name) {
  var sound = new Audio("sounds/" + name + ".mp3");
  sound.play();
}
function animatePress(currentColor) {
  var currentBtn = $("#" + currentColor).addClass("pressed");
  setTimeout(function () {
    currentBtn.removeClass("pressed");
  }, 100);
}
$("button").click(function () {
  var userChosenColor = $(this).attr("id");
  animatePress(userChosenColor);
  userClickedPattern.push(userChosenColor);
  console.log(userClickedPattern);
});
$(document).on("keydown", function(){
    if(!isGameStarted){
        isGameStarted = true;
        nextSequence();
    }
    $(".level-title").text("Level " + level);

});