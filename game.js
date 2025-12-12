// Array of button colours for the game
var buttonColours = ["red", "blue", "green", "yellow"];

// Game Pattern Constant
var gamePattern = [];
var userClickedPattern = [];

// Level starting point
var started = false;
var level = 0;

// Algorithm for selecting random colour
var randomNumber = Math.floor(Math.random() * 4);
var chosenColour = buttonColours[randomNumber];
gamePattern.push(chosenColour); 

// Playing the sound for the chosen colour
function playSound(chosenColour) {
  switch (chosenColour) {
    case "red":
      var redButton = new Audio("sounds/red.mp3");
      redButton.play();
      break;

    case "blue":
      var blueButton = new Audio("sounds/blue.mp3");
      blueButton.play();
      break;

    case "green":
      var greenButton = new Audio("sounds/green.mp3");
      greenButton.play();
      break;

    case "yellow":
      var yellowButton = new Audio("sounds/yellow.mp3");
      yellowButton.play();
      break;

    case "wrong":
      var wrongButton = new Audio("sounds/wrong.mp3");
      wrongButton.play();
      break;
  
    default:
      break;
  }
}


// Detecting Keyboard Press
$(document).keydown (function() {
  if (!started) {
    $("h1").text("Level " + level);
    nextSequence();
    started = true;
  }
});

// Algorithm for what happens when any button is clicked on
$(".btn").click(function() {

  var userChosenColor = $(this).attr("id");
  userClickedPattern.push(userChosenColor);

  playSound(userChosenColor);
  animatePress(userChosenColor);
  
  checkAnswer(userClickedPattern.length - 1);
});

// Algorithm for checking the userClicked patterns against the gamePattern
function checkAnswer(currentLevel) {

  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    console.log("Success");
    
    if(userClickedPattern.length === gamePattern.length){
      setTimeout (function () {
        nextSequence();
      }, 1000);
    }
  } else { // Game Over!
    console.log("wrong");

    playSound("wrong");

    $("body").addClass("game-over");
    setTimeout (function () {
      $("body").removeClass("game-over");
    }, 200);

    $("h1").text("Game Over, Press Any Key to Restart");

    startOver();
  }
}

// Algorithm for the next sequence
function nextSequence() {
  userClickedPattern = [];

  level++;
  $("h1").text("Level " + level);

  var randomNumber = Math.floor(Math.random() * 4);
  var chosenColour = buttonColours[randomNumber];
  gamePattern.push(chosenColour);
  
  $("#" + chosenColour).fadeOut(125).fadeIn(125);
  playSound(chosenColour);
}

// Playing the sound for the "name" of the button colour
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

// Algorithm for animation of a button press
function animatePress(currentColour) {
  $("#" + currentColour).addClass("pressed");
  setTimeout (function () {
    $("#" + currentColour).removeClass("pressed");
  }, 100);
}

// Restarting the game
function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}