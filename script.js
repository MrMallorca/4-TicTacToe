let isPlayer1Turn;
let isPlayer2Turn;
let gameOn = false;
let board = [[0,0,0],
            [0,0,0],
            [0,0,0]];
const winCombinations = [

    // Filas
    [[0,0],[0,1],[0,2]],
    [[1,0],[1,1],[1,2]],
    [[2,0],[2,1],[2,2]],

    // Columnas
    [[0,0],[1,0],[2,0]],
    [[0,1],[1,1],[2,1]],
    [[0,2],[1,2],[2,2]],

    // Diagonales
    [[0,0],[1,1],[2,2]],
    [[0,2],[1,1],[2,0]]
];

window.onload = function()
{
    startGame();
}

function startGame()
{
    gameOn = true;
    isPlayer1Turn = true;
    isPlayer2Turn = false;
    
    console.log("Juego iniciado");

}

function gameManager()
{
    function winMsg(player)
    {
        const content = `
        <div class="modal fade" tabindex="-1" role="dialog" aria-hidden="true" id="modalVictory">
            <div class="modal-dialog" role="document">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Tenemos un ganador!</h5>
                    </button>
                </div>
                <div class="modal-body">
                    Jugador ${player} gana
                </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-primary" data-dismiss="modal" onclick="restartMatch()">Reiniciar</button>
                    </div>
                </div>
            </div>
        </div>`

        document.body.innerHTML += content;

        let modalElement = document.getElementById("modalVictory");

        let modal =
        new bootstrap.Modal(modalElement);
        modal.show();

    } 
    if(checkWinner(1))
    {
        winMsg(1);
        gameOn = false;

    }
    else if(checkWinner(2))
    {
        winMsg(2);
        gameOn = false;
    }
    else
    {
        let freePositions = false;

        for(let i = 0; i < board.length; i++)
        {
            for(let j = 0; j < board[i].length; j++)
            {
                if(board[i][j] == 0)
                {
                    freePositions = true;
                }
            }
        }

        if(freePositions)
        {
            console.log("Aún quedan posiciones por jugar");
        }
        else
        {
            console.log("Empate");
            gameOn = false;
        }
    }
}

function checkWinner(player)
{
    for(let combination of winCombinations)
    {
        let won = combination.every(([x, y]) =>
            board[x][y] === player
        );

        if(won)
        {
            return true;
        }
    }

    return false;
}

function markPositionSelected(boardPosPlayed)
{
    if(gameOn)
    {
        let coor = boardPosPlayed.dataset.coor;
        
        let coorPlayed = coor.split(",").map(Number);

        let label = document.querySelector(
        `label[for="${boardPosPlayed.id}"]`
        );

        let coorX = coorPlayed[0];
        let coorY = coorPlayed[1];
        if(isPlayer1Turn && 
            !isPlayer2Turn && 
            label.textContent.trim() === "")
        {
            board[coorX][coorY] = 1;
            label.innerHTML = "X";
            isPlayer1Turn  = false;
            isPlayer2Turn = true;

            console.log(board);
        }
        else if(!isPlayer1Turn && 
                isPlayer2Turn &&
                label.textContent.trim() === "")
        {
            board[coorX][coorY] = 2;
            label.innerHTML = "O";
            isPlayer2Turn = false;
            isPlayer1Turn = true
            
            console.log(board);

        }
        gameManager();
    }

}

function restartMatch()
{
    location.reload();
}