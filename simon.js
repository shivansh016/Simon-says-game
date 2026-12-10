//lets begin
let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;

let maxm = 0;

let btns = ["red", "yellow", "green", "purple"];




let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("game started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn){ // adding and removing the class flash for 1/4th of second.
    btn.classList.add("gameFlash");
    setTimeout(function(){
        btn.classList.remove("gameFlash");
    }, 250);
}

function userFlash(btn){ // adding and removing the class flash for 1/4th of second.
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    }, 250);
}


function levelUp(){
    userSeq = [];
    level ++;
    maxm = Math.max(level, maxm);
    
    h2.innerText = `level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randCol = btns[randIdx];
    let randBtn = document.querySelector(`.${randCol}`);

    // console.log(randIdx);
    // console.log(randCol);
    // console.log(randBtn);


    gameSeq.push(randCol);
    console.log(gameSeq);

    gameFlash(randBtn);
}

let allbtns = document.querySelectorAll(".btn");

function checkAns(idx){
    //console.log(`current level : ${level}`);
    
    if(userSeq[idx] == gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000); //ek second ka timeout daal diya
        }
    }else{
        h2.innerHTML = `Game over! your score was : ${level}  <br> The max score of the user is ${maxm}. <br> Press any key to start.`;
        
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        }, 250);
        
        reset();
    }
}

function btnPress(){
    //console.log(this);
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id"); //we gave the id as per button color.. in html file
    userSeq.push(userColor);
    //console.log(userSeq);

    checkAns(userSeq.length -1);
}

for(let btn of allbtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    level = 0;
    gameSeq = [];
    userSeq = [];
    started = false;
}


