let zahl1 = "";
let zahl2 = "";
let symbol = "";
let trueOption = "";
const möglichkeiten = [];
let timerStarted = false;
const timer = document.getElementById("timer");
const level = sessionStorage.getItem("level");

function start() {
  getSymbol();
  getNumbers();
  getTrueOption();
  getFalseOptions();
  shuffleOptions(möglichkeiten);
  getButtons();
  startTimer();
}
function getSymbol() {
  let possibility = Math.floor(Math.random() * 10) + 1;
  if (possibility <= 3) {
    symbol = "+";
  } else if (possibility <= 6) {
    symbol = "-";
  } else if (possibility <= 8) {
    symbol = "X";
  } else if (possibility <= 10) {
    symbol = ":";
  }
}

function getNumbers() {
 do{ zahl1 = Math.floor(Math.random() * 100);
     zahl2 = Math.floor(Math.random() * 100);
   }while(
    (level === 'easy' &&
     (((symbol == "X" || symbol == ":") && (zahl1 > 3 || zahl2 > 3)) ||
     ((symbol == "+" || symbol == "-") && (zahl1 > 35 || zahl2 > 35)))
     
      ) ||
    (level === 'medium' && 
     (((symbol == "X" || symbol == ":") && (zahl1 > 6 || zahl2 > 6 || zahl1 <= 3 || zahl2 <= 3)) ||
     ((symbol == "+" || symbol == "-") && (zahl1 > 65 || zahl2 > 65 || zahl1 <= 35 || zahl2 <= 35)))
    ) ||
    (level === 'difficult' && 
     (((symbol == "X" || symbol == ":") && (zahl1 > 10 || zahl2 > 10 || zahl1 <= 6 || zahl2 <= 6)) ||
     ((symbol == "+" || symbol == "-") && (zahl1 > 100 || zahl2 > 100 || zahl1 <= 65 || zahl2 <= 65)))
    )
  )   
}

function shuffleOptions(möglichkeiten) {
  for (let i = möglichkeiten.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [möglichkeiten[i], möglichkeiten[j]] = [möglichkeiten[j], möglichkeiten[i]];
  }
  return möglichkeiten;
}

function getTrueOption() {
  if ((symbol == "-" || symbol == ":") && zahl1 < zahl2) {
    getNumbers();
    getTrueOption();
    return;
}  else if ((symbol == "X") && (zahl1 > 10 || zahl2 > 10)){
    getNumbers();
    getTrueOption();
    return;
  } else if (symbol == ":" && zahl2 == 0) {
    getNumbers();
    getTrueOption();
    return;
  }
  
  if (symbol == "+") {
    trueOption = zahl1 + zahl2;
  } else if (symbol == "-") {
    trueOption = zahl1 - zahl2;
  } else if (symbol == "X") {
    trueOption = zahl1 * zahl2;
  } else if (symbol == ":") {
    let haupt = Math.floor(zahl1 / zahl2);
    let rest = zahl1 % zahl2;
    trueOption = haupt + " Rest " + rest;
  }
  möglichkeiten.length = 0;
  möglichkeiten.push(trueOption);
  
  const rechnung = document.getElementById("rechnung");
  rechnung.textContent = `${zahl1} ${symbol} ${zahl2}`;
}

function getFalseOptions() {
  while (möglichkeiten.length < 4) {
    let option;
    
    if (symbol == ":") {
      let base = Math.floor(Math.random() * 20);
      let rest = Math.floor(Math.random() * 10);
      option = base + " Rest " + rest;
    } else {
      option = Math.floor(Math.random() * 100);
    }
    
    // Prüfe ob die Option bereits existiert
    if (!möglichkeiten.includes(option) && option != trueOption) {
      möglichkeiten.push(option);
    }
  }
}

function getButtons() {
  const container = document.getElementById("options-container");
  container.innerHTML = "";
  möglichkeiten.forEach((option, index) => {
    const button = document.createElement("button");
    button.id = `möglichkeit${index + 1}`;
    button.textContent = option;
    button.addEventListener("click", () => checkRight(option));
    container.appendChild(button);
  });
}

function checkRight(ausgewählteOption) {
  sessionStorage.setItem("trueOption", trueOption.toString());
  if (ausgewählteOption == trueOption) {
    sessionStorage.setItem("richtig", "true");
    window.location.replace("fertig.html");
  } else {
    sessionStorage.setItem("richtig", "false");
    window.location.replace("fertig.html");
  }
}

function startTimer() {
  if (!timerStarted) {
    let startTime = new Date().getTime();
    let fiveMinutes = 1000 * 45;
    let endTime = startTime + fiveMinutes;
    
    setInterval(function() {
      let timeLeft = endTime - new Date().getTime();
      
      if (timeLeft > 0) {
        let minutes = timeLeft / (1000 * 60);
        minutes = Math.floor(minutes);
        let seconds = (timeLeft / 1000) % 60;
        seconds = Math.round(seconds);
        seconds = ('0' + seconds).slice(-2);
        let text = '0' + minutes + ' : ' + seconds;
        timer.innerHTML = text;
      } else {
        timer.innerHTML = "00 : 00";
        sessionStorage.setItem("richtig", "finish");
        window.location.replace("fertig.html");
      }
    }, 1000);
    timerStarted = true;
  }
}
start();
