let boxes=document.querySelectorAll(".box");
console.log(typeof boxes);//objest 
let resetBtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turn0=true;//playerX, player0
const draw1 = () => {
    console.log("inside draw");
    msgContainer.classList.remove("hide");
    msg.textContent = "Draw";
};

const winPatterns=[
    [0,1,2],[0,3,6],[0,4,8],
    [1,4,7],
    [2,5,8],[2,4,6],
    [3,4,5],[6,7,8]
];//2D array
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("clicked");
        if(turn0){
            //player0
            box.innerText="0";
            turn0=false;
        }else{
            //playerX
            box.innerText="X";
            turn0=true;
        }
       
        box.disabled=true;//as if clicked again changed the value so to disabled it 
        //disable an HTML element so that the user cannot interact with it.
        //It is commonly used with <button>, <input>, <textarea>, <select>, and <option> elements.
        checkWinner();
    });
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const showWinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
let winnerFound=false;
const checkWinner=()=>{
    for(let pattern of winPatterns){
        
        //console.log(pattern);
        //console.log(pattern[0],pattern[1],pattern[2]);
        //console.log(boxes[pattern[0]],boxes[pattern[1]],boxes[pattern[2]]);
       // console.log(boxes[pattern[0]].innerText
            //,boxes[pattern[1]].innerText
            //,boxes[pattern[2]].innerText);
        let p1=boxes[pattern[0]].innerText;
        let p2=boxes[pattern[1]].innerText;
        let p3=boxes[pattern[2]].innerText;
        if(p1!="" && p2!="" && p3!=""){

            if(p1===p2  && p2===p3){
                console.log("winner",p1);
                winnerFound=true;
                showWinner(p1);
                return;//stop checking after winning

            }
        }


    }
}
let allFilled=true;
for(let box of boxes){
    if(box.innerText === ""){
        console.log(allFilled);
        allFilled=false;
        break;
    }
}
if(allFilled && !winnerFound){
    console.log(allFilled,winnerFound);

    draw1();
    disableBoxes();
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const resetGame=()=>{
    turn0=0;
    enableBoxes();
    msgContainer.classList.add("hide");

};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);


