//Defining contants and variables.
let ans;
let praise;
let praisePick;
let tryAgain;
let tryAgainPick;
let correctCount=0;
let attemptsCount=0;
let fact=2;
let multiplier=0;
let usedMultipliers=[];
let pendingTimer = null;
let quizMode='random'; //Quiz mode determines the order questions are asked in. Either "in order" or "random".
const praiseArray=['Well Done', 'Great Work', 'Amazing', 'Brilliant'];
const tryAgainArray=['Try Again', 'Have Another Go'];
const timeOut=1000;

//Event listener so users can press the Enter key to submit an answer.
document.querySelector("#ans").addEventListener("keydown", function (e) {
    if (e.key === 'Enter')  {
        buttonPressed();
    }
});

document.querySelector('#closeDialogue').addEventListener("click", () => {
        document.querySelector("#pickFact").close();
});

document.querySelector("#submitButton").addEventListener("click", () => {
        buttonPressed();
});

document.querySelector("#pickFactButton").addEventListener("click", () => {
    document.querySelector("#pickFact").showModal();
}); 

//A function to generate a unique multiplier. It checks which multipliers have been used previously.
const getUniqueMultiplier = () => {
    do {
        multiplier=Math.floor(Math.random()*12+1);
    } while (usedMultipliers.includes(multiplier));
        usedMultipliers.push(multiplier);
        return multiplier;
    };

//Generate multipliers in order from 1 to 12.
const getInOrderMultiplier = () => {
    if (multiplier<13) {
     multiplier++;
     }
    
    return multiplier;
};

document.querySelector("#randomButton").addEventListener("click", () => {
    quizMode='random';
    reset();
});

document.querySelector("#inOrderButton").addEventListener("click", () => {
    quizMode='inOrder';
    reset();
});


//A function to generate the number being multiplied and display the question.
const generateQuestion = () => {
    if (quizMode === 'random') {
        multiplier = getUniqueMultiplier();
        document.querySelector("#question").innerHTML=fact +' × ' + multiplier + ' =  ';
        } else if  (quizMode === 'inOrder') {
            multiplier = getInOrderMultiplier();
            document.querySelector("#question").innerHTML=fact +' × ' + multiplier + ' =  ';
        }            
        
};

//Selecting a fact in the dialogue window. Closes the window, resets the counters and asks a new question.
document.querySelectorAll(".fact-btn").forEach(button => {
    button.addEventListener("click", (e) => {
    fact=Number(e.target.dataset.fact);
    console.log(fact);
    document.querySelector("#pickFact").close();
    reset();
    });
});

//Submits the answer and checks if 12 questions have been asked. If they have it finishes if not it asks the next question.
const submitAns = () => {
          ans=document.querySelector("#ans").value;
           if (ans==="") {
                document.querySelector("#questionFeedback").innerHTML="Enter an answer.";
                setTimeout(clearFeedback, timeOut);
            } else {
          ansNum = Number(ans);
        if (ansNum===fact*multiplier) {
            correctCount++;
            attemptsCount++;
            console.log("Correct " + correctCount);
            if (correctCount===12) {
                                document.querySelector("#ans").style.display = "none";
                                document.querySelector("#finalFeedback").innerHTML="You scored " + correctCount + " out of " + attemptsCount + ".";
                                document.querySelector("#finalFeedback").style.color="blue";
                                document.querySelector("#ans").value="";
                                document.querySelector("#ans").disabled=true;
                                document.querySelector("#question").innerHTML="Finished!";
                                document.querySelector("#submitButton").innerHTML="Restart";
//                                document.querySelector("#submitButton").focus();
                                return;
            } else {
            praisePick=Math.floor(Math.random()*praiseArray.length);
            praise=praiseArray[praisePick];
            document.querySelector("#questionFeedback").innerHTML=praise;
            document.querySelector("#questionFeedback").style.color="blue";
            document.querySelector("#ans").disabled= true;
            document.querySelector("#submitButton").disabled= true;
            nodOnceKea();
            nodOnceSeabird();
            pendingTimer = setTimeout(() => {
                enableInput(); clearFeedback(); clearAns(); generateQuestion(); enableSubmitButton();
            }, timeOut)
            }
        } else {
            attemptsCount++;
            console.log("Attempts " + attemptsCount);
            tryAgainPick=Math.floor(Math.random()*tryAgainArray.length);
            tryAgain=tryAgainArray[tryAgainPick];
            document.querySelector("#questionFeedback").innerHTML=tryAgain;
            document.querySelector("#questionFeedback").style.color="blue";
            document.querySelector("#ans").disabled = true;
            document.querySelector("#submitButton").disabled= true;
            pendingTimer = setTimeout(() => {
                enableInput(); clearFeedback(); clearAns(); enableSubmitButton();
            }, timeOut)
        };
    };
    };

//Make the birds nod when the answer is correct.
const kea = document.getElementById('kea');
const keaHead = document.getElementById('kea-head');

function nodOnceKea() {
    if (kea.classList.contains('nodding')) return;
    kea.classList.add('nodding');
  }
  keaHead.addEventListener('animationend', () => kea.classList.remove('nodding'));

const seabird = document.getElementById('seabird');
const seabirdHead = document.getElementById('seabird-head');

function nodOnceSeabird() {
    if (seabird.classList.contains('nodding')) return;
    seabird.classList.add('nodding');
  }
  seabirdHead.addEventListener('animationend', () => seabird.classList.remove('nodding'));

//Show which mode is selected.
const showSelectedMode = () => {
    const inOrderButton = document.querySelector("#inOrderButton");
    const randomButton = document.querySelector("#randomButton");

    inOrderButton.classList.toggle("selected", quizMode === 'inOrder');
    randomButton.classList.toggle("selected", quizMode === 'random');
};

//Changes the submit answer button to a restart button once all questions have been asked.
const buttonPressed = () => {
    if (correctCount>=12) {
        reset();
    } else {
        submitAns();
    };
};

//Function to clear feedback.
const clearFeedback = () => {
    document.querySelector("#questionFeedback").innerHTML="";
    document.querySelector("#finalFeedback").innerHTML="";
};

//Function to clear the answer field.
const clearAns = () => {
    document.querySelector("#ans").value="";
    document.querySelector("#ans").focus();
}; 

//Function to disable the answer field when feedback is being displayed.
const enableInput = () => {
    document.querySelector("#ans").disabled = false;
};


const enableSubmitButton = () => {
    document.querySelector("#submitButton").disabled = false;
}

//A function to reset the quiz. It clears all counts and stored multiplers and activates the answer field.
const reset = () => {
    clearTimeout(pendingTimer);
    showSelectedMode();
    clearFeedback();
    enableInput();
    enableSubmitButton();
    clearAns();
    correctCount=0;
    attemptsCount=0;
    usedMultipliers=[];
    document.querySelector("#submitButton").innerHTML="Submit";
    multiplier=0;
    generateQuestion();
    document.querySelector("#ans").style.display="";
};

//Calling the generate question function.
showSelectedMode();
generateQuestion();


