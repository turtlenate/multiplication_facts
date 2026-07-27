//Defining contants and variables.
let ans;
let ansNum;
let praise;
let praisePick;
let tryAgain
let tryAgainPick
let correctCount=0;
let attemptsCount=0;
let fact=2;
let multiplier;
let usedMultipliers=[];
const praiseArray=['Well Done', 'Great Work', 'Amazing', 'Brilliant'];
const tryAgainArray=['Try Again', 'Have Another Go'];
const timeOut=1000;

//Event listener so users can press the Enter key to submit an answer.
document.querySelector("#ans").addEventListener("keydown", function (e) {
    if (e.key === 'Enter')  {
        buttonPressed();
    }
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


//A function to generate the number being multiplied and display the question.
const generateQuestion = () => {
    getUniqueMultiplier();
    document.querySelector("#question").innerHTML=fact +' × ' + multiplier + ' =  ';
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
        ansNum = Number(ans);
        if (ansNum===fact*multiplier) {
            correctCount++;
            attemptsCount++;
            console.log("Correct " + correctCount);
            if (correctCount===12) {
                                document.querySelector("#feedback").innerHTML="Finished! " + correctCount + " out of " + attemptsCount + ".";
                                document.querySelector("#feedback").style.color="blue";
                                document.querySelector("#ans").value="";
                                document.querySelector("#ans").disabled=true;
                                document.querySelector("#question").innerHTML="Quiz Over.";
                                document.querySelector("#submitButton").innerHTML="Restart";
                                return;
            } else {
            praisePick=Math.floor(Math.random()*praiseArray.length);
            praise=praiseArray[praisePick];
            document.querySelector("#feedback").innerHTML=praise;
            document.querySelector("#feedback").style.color="blue";
            document.querySelector("#ans").disabled= true;
            setTimeout(enableInput, timeOut);
            setTimeout(clearFeedback, timeOut);
            setTimeout(clearAns, timeOut);
            setTimeout(generateQuestion, timeOut);    
                }
        } else {
            attemptsCount++;
            console.log("Attempts " + attemptsCount);
            tryAgainPick=Math.floor(Math.random()*tryAgainArray.length);
            tryAgain=tryAgainArray[tryAgainPick];
            document.querySelector("#feedback").innerHTML=tryAgain;
            document.querySelector("#feedback").style.color="blue";
            document.querySelector("#ans").disabled = true;
            setTimeout(enableInput, timeOut);
            setTimeout(clearFeedback, timeOut);
            setTimeout(clearAns, timeOut);
        };
    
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
    document.querySelector("#feedback").innerHTML="";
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

//A function to reset the quiz. It clears all counts and stored multiplers and activates the answer field.
const reset = () => {
    clearFeedback();
    clearAns();
    enableInput();
    correctCount=0;
    attemptsCount=0;
    usedMultipliers=[];
    document.querySelector("#submitButton").innerHTML="Submit";
    generateQuestion();
};

//Calling the generate question function.
generateQuestion();


