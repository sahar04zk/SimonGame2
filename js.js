let buttoncolors=['red','green','yellow','blue'];

let userSelectPattern=[];
let gamePattern=[];
let level=0;
let start=false;

document.addEventListener('keydown',startGame)
document.getElementById('level-title').addEventListener('click',startGame)
function startGame(){
    if(start) return;
    start=true;
    nextLevel();
}

let button=document.querySelectorAll('.btn');
for(let i=0;i<button.length;i++){
    // //////
    if(!start) console.log('game dosent start');
    button[i].addEventListener('click',function(){
        let buttonId=this.id;
        userSelectPattern.push(buttonId);

        animatePress(buttonId)
        playSound(buttonId);

        checkAnswer(userSelectPattern.length-1);
    })
}


function nextLevel(){
    userSelectPattern=[];
    level++;
    document.getElementById('level-title').innerHTML=`level ${level}`;
    let rand=Math.floor(Math.random()*4);
    let randbut=buttoncolors[rand];
    gamePattern.push(randbut);

    let chosebutton=document.querySelector(`#${randbut}`);
    chosebutton.style.animation = "flasher 2s infinite linear";
    setTimeout(function(){
        chosebutton.style.animation ="none";
    },100)

    playSound(randbut);
}



function checkAnswer(selecterbutton){
    if(userSelectPattern[selecterbutton]===gamePattern[selecterbutton]){
        if(userSelectPattern.length===gamePattern.length){
            setTimeout(function(){
               nextLevel();
            },1000)
            
        }
    }else{
        document.getElementById('level-title').innerHTML=`Game Over, Press Any Key to Restart`;
        document.body.classList.add('game-over');
        setTimeout(()=>{
            document.body.classList.remove('game-over');
        },200)

        playSound('wrong');
        startOver();
    }
}


function playSound(name){
    let sound=new Audio(`./sounds/${name}.mp3`);
    sound.play();
}

function animatePress(butname){
     let anim=document.querySelector(`#${butname}`);
    // let anim=document.getElementById(butname);
    anim.classList.add("pressed");
    setTimeout(()=>{
    anim.classList.remove("pressed");
    },100)
}

function startOver(){
    level=0;
    userSelectPattern=[];
    gamePattern=[];
    start=false;
}