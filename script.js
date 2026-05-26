function startfocus() {
  let timer = document.getElementById("timer").value;
  let message = document.getElementById("message");
  let startbutton=document.getElementById("startbutton");

  if (timer == "25-5") {
    message.innerText = "Pomodoro started: 25 min focus and 5 min break.";
    startbutton.innerText = "Stay focused. Earn coins.";
  } 
  else if (timer == "50-10") {
    message.innerText = "Deep Work started: 50 min focus and 10 min break.";
    startbutton.innerText = "Stay focused. Earn coins.";
  } 
  else {
    let focustime = document.getElementById("focustime").value;
    let breaktime = document.getElementById("breaktime").value;

    message.innerText = "Custom timer started: " + focustime + " min focus and " + breaktime + " min break.";
    startbutton.innerText = "Stay focused. Earn coins.";
  }
}