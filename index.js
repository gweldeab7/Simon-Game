var buttonColors = ["green", "red", "yellow", "blue"];

var gamePatter = [];
var level = 0;
var userClickedPattern = [];
function nextSequence() {
  var randomNumber = Math.floor(Math.random() * 4);
  var randomColor = buttonColors[randomNumber];
  gamePatter.push(randomColor);

  $("#" + randomColor)
    .fadeOut(100)
    .fadeIn(100);
    level++;
    
}

nextSequence();
function playSound(name) {
    var sound = new Audio("/sounds/"+name+".mp3");
    sound.play();
}
function animantePress(currentColor){
    var currentButn =$("#"+currentColor).addClass("pressed");
    setTimeout(function(){
        currentButn.removeClass("pressed")
    },100)

}
var butn = $("button").click(function () {
  var userChoosenColor = $(this).attr("id");
  animantePress(userChoosenColor);
  userClickedPattern.push(userChoosenColor);
  console.log(userClickedPattern);
});

$("document").on("keydown", function(event){
    if(level ==0){
        nextSequence();
    }
})
