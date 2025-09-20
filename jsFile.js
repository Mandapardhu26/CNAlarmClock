// Function to update the digital clock display every second
function updateClock() {
  const now = new Date();// Get the current date and time
  // Format hours to 12-hour format, padding with leading zero if needed
  const hours = now.getHours() > 12 ? (now.getHours() - 12).toString().padStart(2, '0') : now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');// Format minutes with leading zero
  const seconds = now.getSeconds().toString().padStart(2, '0'); // Format seconds with leading zero
  const ampm = now.getHours() >= 12 ? 'PM' : 'AM'; // Determine AM/PM based on hour
  // Update the DOM elements with the current time
  document.getElementById('hrs').textContent = hours;
  document.getElementById('mins').textContent = minutes;
  document.getElementById('secs').textContent = seconds;
  document.getElementById('ampm').textContent = ampm;
}
// Call updateClock every 1000ms (1 second) to keep the clock updated
setInterval(updateClock, 1000);
// Array to store set alarm times
let arr = [];
// Create an Audio object for the alarm sound, set to loop
var alarmBGM = new Audio("alarmBGM.mp3")                                                                                                 
alarmBGM.loop = true;

// // Get initial values from input fields (though these are not used directly in the code)
// let setHr = document.getElementById("alarmHrs").value;
// let setMin = document.getElementById("alarmMins").value;
// let setSec = document.getElementById("alarmSecs").value;
// let setAMPM = document.getElementById("alarmAmpm").value;
// let colorChange = document.getElementsByClassName("time");
 let setAlarm = document.getElementById("setButton");

   setAlarm.addEventListener('click', function(){  
      let selectedHr = document.getElementById("alarmHrs").value;
      let selectedMin = document.getElementById("alarmMins").value;
      let selectedSec = document.getElementById("alarmSecs").value;
      let selectedAMPM = document.getElementById("alarmAmpm").value;
     console.log("Alarm is set to " + selectedHr + ":" + selectedMin + ":" + selectedSec + " " + selectedAMPM);
       let alarmTime = selectedHr + ":" + selectedMin + ":" + selectedSec + " " + selectedAMPM;
       if(arr.length >= 5){
         alert("You can set a maximum of 5 alarms only.");
         return;
       }
        arr.push(alarmTime);
        let listItem = document.createElement("li");
        let label = document.createElement("label");
        let deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";
        deleteButton.className = "delete";
        label.innerText = alarmTime;
        listItem.appendChild(label);
        listItem.appendChild(deleteButton);
        document.getElementById("incomplete-alarms").appendChild(listItem);
        deleteButton.addEventListener('click', function(){
        document.getElementById("incomplete-alarms").removeChild(listItem);
        let index = arr.indexOf(alarmTime);
        if (index > -1) {
          arr.splice(index, 1);
        }
       
        console.log("Deleted alarm " + alarmTime);

      });
  });  
 
  setInterval(function(){
    let now = new Date();
    let currentHr = now.getHours() > 12 ? (now.getHours() - 12).toString().padStart(2, '0') : now.getHours().toString().padStart(2, '0'); 
    let currentMin = now.getMinutes().toString().padStart(2, '0');
    let currentSec = now.getSeconds().toString().padStart(2, '0');
    let currentAMPM = now.getHours() >= 12 ? 'PM' : 'AM';
    let currentTime = currentHr + ":" + currentMin + ":" + currentSec + " " + currentAMPM;  
    for(let i=0; i<arr.length; i++){
      if(arr[i] === currentTime){ 
        alarmBGM.play();
        alert("Alarm ringing for WAKE UP " + arr[i]);
      }

    }      
  },1000);
  setClearAlarm = document.getElementById("setClear");
  setClearAlarm.addEventListener('click', function(){
    alarmBGM.pause();


    console.log("Alarm cleared");

  });




 