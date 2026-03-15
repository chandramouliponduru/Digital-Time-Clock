//To fetch the data from html file:
let hours = document.getElementById("hrs");
let minutes = document.getElementById("mins");
let seconds = document.getElementById("secs");


//For updating time continously by dynamically:
function updateClock(){
   const currentTime = new Date();
   //console.log(currentTime);

hours.innerHTML = (currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours();
minutes.innerHTML = (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
seconds.innerHTML = (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();
};

setInterval(updateClock,1000);
updateClock();