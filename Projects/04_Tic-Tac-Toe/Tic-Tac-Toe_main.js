/*
Task - 01
    Add a background image to the body of the page using the provided resource.
    Add a heading with the text, Tic-Tac-Toe.
*/
const body = document.querySelector("body");
body.style.backgroundColor = "#ff7700";
body.style.backgroundImage = "url('https://static.vecteezy.com/system/resources/previews/020/882/557/original/landscape-mountains-sunrise-background-landscape-illustration-with-orange-gradient-color-vector.jpg')";
body.style.backgroundAttachment = "fixed";
body.style.backgroundSize = "cover";
//heading
const heading = document.createElement("h1");
heading.textContent = "Tic-Tac-Toe";
heading.style.textAlign = "center";
heading.style.color = "white";
body.appendChild(heading);

/*
Task - 02
    Create a basic 3 x 3 grid structure.
    Ensure that the grid doesn't change shape on different screen sizes.
    Add a Reset button.
    Style the button as shown in the adjacent image.
*/
//grid container
const gridContainer = document.createElement("div");
gridContainer.className = "grid-container";
gridContainer.style.display = "grid";
gridContainer.style.gridTemplateColumns = "repeat(3, 200px)";
gridContainer.style.gridTemplateRows = "repeat(3, 200px)";
gridContainer.style.gap = "10px";
gridContainer.style.justifyContent = "center";
gridContainer.style.marginTop = "20px";
body.appendChild(gridContainer);
//create grid items
for (let i = 0; i < 9; i++) {
    const gridItem = document.createElement("div");
    gridItem.style.width = "200px";
    gridItem.style.height = "200px";
    gridItem.style.backgroundColor = "white";
    gridItem.style.border = "3px solid black";
    gridContainer.appendChild(gridItem);
}
//reset button
const resetButton = document.createElement("button");
resetButton.textContent = "Reset";
resetButton.style.display = "block";
resetButton.style.margin = "40px auto";
resetButton.style.padding = "10px 20px";
resetButton.style.fontSize = "16px";
resetButton.style.backgroundColor = "green";
resetButton.style.color = "white";
resetButton.style.border = "none";
resetButton.style.borderRadius = "5px";
resetButton.style.cursor = "pointer";
resetButton.style.width = "225px";
resetButton.style.height = "65px";
body.appendChild(resetButton);

/*
Task - 03
    1. Add functionality to show player moves.
    2. The game should keep a count of clicks on the 3 x 3 grid.
    3. Any time an empty cell is clicked in the game, it should add either an X or an O inside that cell. 
        Get these icons from the provided resource.
    4. When an empty cell is clicked, if the number of clicks inside the grid is odd, add an X inside the cell.
    5. When an empty cell is clicked, if the number of clicks inside the grid is even, add an O inside the cell.
    6. Ensure that you only count the first click on a cell. 
        Once the cell shows either an X or an O, any further clicks on that cell should be meaningless.
    7. Add functionality in the Reset button so that when clicked, it should remove all Xs and Os from the grid. 
        This should restore the game to its initial state so that a new game can be started.
*/
// 2
let clickCount = 0;
//3
let xIcon = "url('https://cdn-icons-png.flaticon.com/512/1828/1828778.png')";
let oIcon = "url('https://www.svgrepo.com/show/472742/o.svg')";
const gridItems = document.querySelectorAll(".grid-container div");
gridItems.forEach((item) => {
    item.addEventListener("click", () => {
        if (item.style.backgroundImage === "") {
            clickCount++;
            //4 & 5
            if (clickCount % 2 === 1) {
                item.style.backgroundImage = xIcon;
                item.style.backgroundSize = "contain";
                item.style.backgroundRepeat = "no-repeat";
                item.style.backgroundPosition = "center";
            } else {
                item.style.backgroundImage = oIcon;
                item.style.backgroundSize = "contain";
                item.style.backgroundRepeat = "no-repeat";
                item.style.backgroundPosition = "center";
            }
        }
    });
});
//7 Reset Button functionality
resetButton.addEventListener("click", () => {
    gridItems.forEach((item) => {
        item.style.backgroundImage = "";
        item.style.backgroundColor = "white";
    });
    winnerText.textContent = "";
    clickCount = 0;
});

/* 
Task 04
    1. The icons could be in the same vertical, horizontal or diagonal line.
    2. Display the winner by adding text below the grid and above the Reset button.
    3. The text should say O wins! if there are three Os in a straight line.
    4. The text should say X wins! if there are three Xs in a straight line.
    5. Change the background colour to lightgreen for the three cells which make the winning line.
*/
//winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];
//winner text
const winnerText = document.createElement("h2");
winnerText.style.textAlign = "center";
winnerText.style.color = "white";
body.insertBefore(winnerText, resetButton);

function checkWinner() {
    winningCombinations.forEach((combination) => {
        const [a, b, c] = combination;
        if (
            gridItems[a].style.backgroundImage !== "" &&
            gridItems[a].style.backgroundImage === gridItems[b].style.backgroundImage &&
            gridItems[a].style.backgroundImage === gridItems[c].style.backgroundImage
        ) {
            // Winner found
            const winner = gridItems[a].style.backgroundImage === xIcon ? "X" : "O";
            winnerText.textContent = `${winner} wins!`;
            // Change background color of winning cells
            gridItems[a].style.backgroundColor = "lightgreen";
            gridItems[b].style.backgroundColor = "lightgreen";
            gridItems[c].style.backgroundColor = "lightgreen";
        }
    });
};
// Check winner after each move
gridItems.forEach((item) => {
    item.addEventListener("click", () => {
        checkWinner();
    });
});