// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
import 'bootstrap'
//= require jquery3
//= require popper
//= require bootstrap-sprockets
//= require bootstrap


// this file creates and displays w timer which, when over, initiates the body of my home page to change color and display an image
function startTimer() {
    let timeLeft = 5;
    let timerDisplay = document.getElementById("timer");
    

    //displays timer value, deincrements every second
    timerDisplay.textContent = `Time left: ${timeLeft} seconds`;
    let timer = setInterval(function() {
        timeLeft--;
        timerDisplay.textContent = `WAIT ${timeLeft} SECOND(S)`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            document.getElementById("timerover").classList.add("party"); // attaches the css party element to the body of my index page
            document.getElementById("partypic").style.display = "block"; // unhides the image


        }
    }, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
    startTimer();
  });