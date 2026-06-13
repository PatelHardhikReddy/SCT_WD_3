const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restart");

const pvpBtn = document.getElementById("pvpBtn");
const cpuBtn = document.getElementById("cpuBtn");

let board =
["","","","","","","","",""];

let currentPlayer = "X";
let gameActive = true;
let vsComputer = false;

const winningCombinations = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

function handleCellClick() {

    const index = this.dataset.index;

    if(
        board[index] !== "" ||
        !gameActive
    ){
        return;
    }

    makeMove(index,currentPlayer);

    if(
        vsComputer &&
        gameActive &&
        currentPlayer === "O"
    ){
        setTimeout(computerMove,500);
    }
}

function makeMove(index,player){

    board[index] = player;

    cells[index].textContent = player;

    cells[index].classList.add(
        player.toLowerCase()
    );

    checkResult();
}

function checkResult(){

    let winner = null;

    winningCombinations.forEach(combo => {

        const [a,b,c] = combo;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){
            winner = board[a];
        }
    });

    if(winner){

        statusText.textContent =
        `🎉 Player ${winner} Wins!`;

        gameActive = false;

        return;
    }

    if(!board.includes("")){

        statusText.textContent =
        "🤝 It's a Draw!";

        gameActive = false;

        return;
    }

    currentPlayer =
    currentPlayer === "X"
    ? "O"
    : "X";

    statusText.textContent =
    `Player ${currentPlayer}'s Turn`;
}

function computerMove(){

    let available = [];

    board.forEach((cell,index)=>{

        if(cell===""){
            available.push(index);
        }
    });

    if(available.length === 0){
        return;
    }

    const randomIndex =
    available[
        Math.floor(
            Math.random() *
            available.length
        )
    ];

    makeMove(randomIndex,"O");
}

function restartGame(){

    board =
    ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent =
    "Player X's Turn";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o"
        );
    });
}

pvpBtn.addEventListener("click",()=>{

    vsComputer = false;

    pvpBtn.classList.add("active");
    cpuBtn.classList.remove("active");

    restartGame();
});

cpuBtn.addEventListener("click",()=>{

    vsComputer = true;

    cpuBtn.classList.add("active");
    pvpBtn.classList.remove("active");

    restartGame();
});

cells.forEach(cell =>
    cell.addEventListener(
        "click",
        handleCellClick
    )
);

restartBtn.addEventListener(
    "click",
    restartGame
);