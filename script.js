let coins = 0;
let sessioncoins = 0;
let focustime = 0;
let breaktime = 0;
let timerseconds = 0;
let timerinterval;
let breakinterval;
let breaktaken = false;
let openbreakseconds = 0;
let timedbreakseconds = 0;
let timedbreaklimit = 0;

// login
function login() {
  let email = document.getElementById("email").value;
  let username = document.getElementById("username").value;
  let dob = document.getElementById("dob").value;
  let loginmessage = document.getElementById("loginmessage");

  if (email == "" || username == "" || dob == "") {
    loginmessage.innerText = "Please fill all details before entering.";
    return;
  }

  coins = 15;
  document.getElementById("coins").innerText = coins;

  document.getElementById("loginpage").style.display = "none";
  document.getElementById("homepage").style.display = "block";

  document.getElementById("message").innerText = "Welcome, " + username + "! +15 login bonus coins added.";
}
//showing custom timer only when custom is selected
function checktimer() {
  let timer = document.getElementById("timer").value;
  let customtimer = document.getElementById("customtimer");

  if (timer == "custom") {
    customtimer.style.display = "block";
  } 
  else {
    customtimer.style.display = "none";
  }
}

//focus session
function startfocus() {
  let timer = document.getElementById("timer").value;
  let message = document.getElementById("message");
  let cointext = document.getElementById("coins");
  let timerdisplay = document.getElementById("timerdisplay");
  let startarea = document.getElementById("startarea");
  let focusarea = document.getElementById("focusarea");
  let breakoptions = document.getElementById("breakoptions");

  if (timer == "25-5") {
    focustime = 25;
    breaktime = 5;
  } 
  else if (timer == "50-10") {
    focustime = 50;
    breaktime = 10;
  } 
  else {
    focustime = Number(document.getElementById("focustime").value);
    breaktime = Number(document.getElementById("breaktime").value);
  }
  if (focustime <= 0) {
    message.innerText = "Please enter a valid focus time.";
    return;
  }
  clearInterval(timerinterval);
  clearInterval(breakinterval);

  sessioncoins = 2;
  coins = coins + 2;
  cointext.innerText = coins;

  breaktaken = false;
  openbreakseconds = 0;
  timerseconds = focustime * 60;

  startarea.style.display = "none";
  focusarea.style.display = "block";
  breakoptions.style.display = "none";

  message.innerText = "All the best for your focus session! +2 coins added for starting.";

  timerinterval = setInterval(function () {
    let minutes = Math.floor(timerseconds / 60);
    let seconds = timerseconds % 60;

    if (seconds < 10) {
      seconds = "0" + seconds;
    }

    timerdisplay.innerText = "Time left: " + minutes + ":" + seconds;

    if (timerseconds <= 0) {
      completefocus();
    }

    timerseconds = timerseconds - 1;
  }, 1000);
}

function completefocus() {
  let message = document.getElementById("message");
  let cointext = document.getElementById("coins");
  let timerdisplay = document.getElementById("timerdisplay");
  let startarea = document.getElementById("startarea");
  let focusarea = document.getElementById("focusarea");
  let breakoptions = document.getElementById("breakoptions");

  clearInterval(timerinterval);
  clearInterval(breakinterval);

  let focuscoins = focustime;
  let bonuscoins = 5;

  if (breaktaken == true) {
    bonuscoins = 2;
  }

  let earnedcoins = focuscoins + bonuscoins;

  coins = coins + earnedcoins;
  sessioncoins = sessioncoins + earnedcoins;
  cointext.innerText = coins;

  if (breaktaken == true) {
    message.innerText = "Focus completed! You earned " + earnedcoins + " coins with a comeback bonus.";
  } 
  else {
    message.innerText = "Congratulations! You completed your focus session and earned " + earnedcoins + " coins.";
  }

  timerdisplay.innerText = "Focus session completed.";
  startarea.style.display = "block";
  focusarea.style.display = "none";
  breakoptions.style.display = "none";
}

function showbreakoptions() {
  let breakoptions = document.getElementById("breakoptions");
  breakoptions.style.display = "block";
}

// timed break
function starttimedbreak() {
  let breakminutes = Number(document.getElementById("breakminutes").value);
  let message = document.getElementById("message");

  if (breakminutes <= 0) {
    message.innerText = "Please enter a valid break time.";
    return;
  }

  let maxbreakcost = breakminutes * 2;

  if (coins < maxbreakcost) {
    message.innerText = "Not enough coins. You need " + maxbreakcost + " coins to start this timed break.";
    return;
  }

  clearInterval(timerinterval);
  clearInterval(breakinterval);

  breaktaken = true;
  timedbreakseconds = 0;
  timedbreaklimit = breakminutes * 60;

  message.innerText = "Timed break started. You will lose coins only for the time you actually use.";

  breakinterval = setInterval(function () {
    timedbreakseconds = timedbreakseconds + 1;

    let remainingseconds = timedbreaklimit - timedbreakseconds;

    let minutes = Math.floor(remainingseconds / 60);
    let seconds = remainingseconds % 60;

    if (seconds < 10) {
      seconds = "0" + seconds;
    }

    document.getElementById("timerdisplay").innerText = "Break time left: " + minutes + ":" + seconds;

    if (timedbreakseconds >= timedbreaklimit) {
      endtimedbreak();
    }
  }, 1000);
}

// end timed break
function endtimedbreak() {
  let message = document.getElementById("message");
  let cointext = document.getElementById("coins");

  clearInterval(breakinterval);

  let usedminutes = Math.ceil(timedbreakseconds / 60);
  let lostcoins = usedminutes * 2;

  coins = coins - lostcoins;
  sessioncoins = sessioncoins - lostcoins;

  if (coins < 0) {
    coins = 0;
  }

  cointext.innerText = coins;

  message.innerText = "Timed break ended after " + usedminutes + " min. You lost " + lostcoins + " coins.";

  resumefocus();
}
// open break
function startopenbreak() {
  let message = document.getElementById("message");

  if (coins < 60) {
    message.innerText = "Open Break requires at least 60 coins. Try a Timed Break instead.";
    return;
  }

  clearInterval(timerinterval);
  clearInterval(breakinterval);

  breaktaken = true;
  openbreakseconds = 0;

  message.innerText = "Open Break started. End it when you return. If it crosses 60 minutes, the session will stop.";

  breakinterval = setInterval(function () {
    openbreakseconds = openbreakseconds + 1;

    let minutes = Math.floor(openbreakseconds / 60);
    let seconds = openbreakseconds % 60;

    if (seconds < 10) {
      seconds = "0" + seconds;
    }

    document.getElementById("timerdisplay").innerText = "Open Break running: " + minutes + ":" + seconds;

    if (openbreakseconds > 3600) {
      clearInterval(breakinterval);
      stopsession();
      document.getElementById("message").innerText =
        "Open Break crossed 60 minutes. Session stopped and current session coins were removed.";
    }
  }, 1000);
}

// end open break
function endopenbreak() {
  let message = document.getElementById("message");
  let cointext = document.getElementById("coins");

  clearInterval(breakinterval);

  let openbreakminutes = Math.ceil(openbreakseconds / 60);
  let lostcoins = openbreakminutes * 2;

  if (coins < lostcoins) {
    coins = 0;
    sessioncoins = 0;
    message.innerText = "Open Break ended. You did not have enough coins, so your coins became 0.";
  } 
  else {
    coins = coins - lostcoins;
    sessioncoins = sessioncoins - lostcoins;
    message.innerText = "Open Break ended after " + openbreakminutes + " min. You lost " + lostcoins + " coins.";
  }

  cointext.innerText = coins;

  resumefocus();
}

// resume focus after break
function resumefocus() {
  clearInterval(timerinterval);

  timerinterval = setInterval(function () {
    let minutes = Math.floor(timerseconds / 60);
    let seconds = timerseconds % 60;

    if (seconds < 10) {
      seconds = "0" + seconds;
    }

    document.getElementById("timerdisplay").innerText = "Time left: " + minutes + ":" + seconds;

    if (timerseconds <= 0) {
      completefocus();
    }

    timerseconds = timerseconds - 1;
  }, 1000);
}


// stop session
function stopsession() {
  let message = document.getElementById("message");
  let cointext = document.getElementById("coins");
  let timerdisplay = document.getElementById("timerdisplay");

  let startarea = document.getElementById("startarea");
  let focusarea = document.getElementById("focusarea");
  let breakoptions = document.getElementById("breakoptions");

  clearInterval(timerinterval);
  clearInterval(breakinterval);

  coins = coins - sessioncoins;

  if (coins < 0) {
    coins = 0;
  }

  sessioncoins = 0;
  cointext.innerText = coins;

  timerdisplay.innerText = "Session stopped.";
  message.innerText = "Session stopped. Coins earned in this session were removed.";

  startarea.style.display = "block";
  focusarea.style.display = "none";
  breakoptions.style.display = "none";
}


// restart session
function restartsession() {
  stopsession();
  startfocus();
}

// profile menu
function toggleprofilemenu() {
  let profilemenu = document.getElementById("profilemenu");

  if (profilemenu.style.display == "block") {
    profilemenu.style.display = "none";
  } 
  else {
    profilemenu.style.display = "block";
  }
}

// home features
function openfeature(feature) {
  let dashboard = document.getElementById("dashboard");
  let timersection = document.getElementById("timersection");
  let homeinfo = document.getElementById("homeinfo");

  timersection.style.display = "none";

  if (feature == "solo") {
    dashboard.style.display = "none";
    timersection.style.display = "block";
  } 
  else if (feature == "private") {
    homeinfo.innerText = "Private Group section will include room code, squad goals, and leaderboards.";
  } 
  else if (feature == "public") {
    homeinfo.innerText = "Public Group section will include category-based focus rooms.";
  } 
  else if (feature == "journal") {
    homeinfo.innerText = "Daily Journal will help you reflect on your focus and improvements.";
  } 
  else if (feature == "todo") {
    homeinfo.innerText = "To-do List will help you quickly manage daily tasks.";
  } 
  else if (feature == "achievements") {
    homeinfo.innerText = "Achievements will show comeback badges, best focus records, and weekly wins.";
  } 
  else if (feature == "profile") {
    homeinfo.innerText = "Profile section will allow username and basic details editing.";
  } 
  else if (feature == "coinrules") {
    homeinfo.innerText = "Coin Rules: +2 to start, +1 per focus minute, +5 for full completion, +2 comeback bonus, -2 per extra break minute.";
  } 
  else if (feature == "help") {
    homeinfo.innerText = "Help section will explain how to use focus sessions, breaks, coins, and groups.";
  } 
  else if (feature == "contact") {
    homeinfo.innerText = "Contact Us section will be added later.";
  }
}
// back to dashboard
function backhome() {
  document.getElementById("timersection").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("profilemenu").style.display = "none";
}
