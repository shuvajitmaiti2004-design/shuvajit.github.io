console.log("Welcome to Tic Tac Toc");
let music = new Audio("music.mp3");
let audioTurn = new Audio("ting.mp3");
let gameover = new Audio("gameover.mp3");
let turn = "X";
let gameov = false;

//function to change the turm
const changeturn =()=>{
  return turn === "X"?"O":"X";
}
//function to check for a win
const checkwinner = ()=>{
   let boxtexts = document.getElementsByClassName('boxtex');
   let wins = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ];
  wins.forEach(e =>{
    if((boxtexts[e[0]].innerText === boxtexts[e[1]].innerText) && (boxtexts[e[1]].innerText === boxtexts[e[2]].innerText) &&(boxtexts[e[0]].innerText !== ''))
    {
      document.querySelector('.info').innerText = boxtexts[e[0]].innerText  + " won (❁´◡`❁)";
      gameover.play();
      gameov = turn;
      document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width="200px";
    }
  } );

}

//game function

let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element =>{
  let boxtex = element.querySelector('.boxtex');
    element.addEventListener( 'click', ()=>{
      music.play();
      if (boxtex.innerText === ''){
        boxtex.innerText = turn;
        turn = changeturn();
        audioTurn.play();
        checkwinner();
        if(!gameov){
          document.getElementsByClassName("info")[0].innerText = "Turn For " + turn + "👍^_^";
        }
        

      }
    })
  
})

//+reset the game click the reset button
reset.addEventListener('click', ()=>{
  let boxtexs = document.querySelectorAll('.boxtex');
  Array.from(boxtexs).forEach(element => {
    element.innerText="";
    turn ="X";
    gameov = false;
    document.getElementsByClassName("info")[0].innerText =  "The First Term will be X 👩‍🏫^_^";
    
    document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width="0px";
  })
})