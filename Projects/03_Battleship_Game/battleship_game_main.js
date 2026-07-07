/*
Task 1
    Add the tomato background colour to the body.
    Add the heading Battleship on the page.
    Underline the heading using light red colour.
*/
const body = document.body;
body.style.backgroundColor = 'tomato';
//heading
const heading = document.createElement('h1');
heading.textContent = 'Battleship';
heading.style.color = 'white';
heading.style.textDecoration = 'underline';
heading.style.textDecorationColor = 'pink';
body.appendChild(heading);
//center the heading
heading.style.textAlign = 'center';

/*
Task 2
    Create the 4 x 4 game grid with a border colour of snow.
    Add the Reset button below this grid.
    Give a box-shadow to the Reset button using the light red colour.
*/
//game grid container
const gameGridContainer = document.createElement('div');
gameGridContainer.className = 'game-grid-container';
body.appendChild(gameGridContainer);
//4x4 game grid
const gameGrid = document.createElement('table');
for (let i = 0; i < 4; i++) {
    let row = document.createElement('tr');
    for (let j = 0; j < 4; j++) {
        const cell = document.createElement('td');
        cell.style.width = '100px';
        cell.style.height = '100px';
        cell.style.border = '1.5px solid snow';
        row.appendChild(cell);
    }
    gameGrid.appendChild(row);
}
gameGridContainer.appendChild(gameGrid);
//remove default table border spacing.
gameGrid.style.borderCollapse = 'collapse';
//center the game grid container.
gameGridContainer.style.display = 'flex';
gameGridContainer.style.justifyContent = 'center';
//add margin top.
gameGridContainer.style.marginTop = '20px';
//Reset button
const resetButton = document.createElement('button');
resetButton.textContent = 'Reset';
resetButton.style.display = 'block';
resetButton.style.margin = '20px auto';
resetButton.style.padding = '10px 20px';
resetButton.style.fontSize = '16px';
//add pink, large, offset to right solid box shadow to reset button.
resetButton.style.boxShadow = '5px 5px 0px 0px pink';
body.appendChild(resetButton);

/*
Task 3
    When a player clicks a cell, reveal the image hidden inside, either an image of ship or sea.
*/
const shipImageUrl = 'https://ik.imagekit.io/d9mvewbju/Course/BigbinaryAcademy/battleship-image_e6bWCZ1w4.png';
const seaImageUrl = 'https://ik.imagekit.io/d9mvewbju/Course/BigbinaryAcademy/seamless-pattern-waves-various-shades-blue-vector-underwater-design-96891651_aSd5pmbaM.webp';

//add 5 ship images and 11 sea images. Each cell should have one image.
const allCells = gameGrid.querySelectorAll('td');
const images = [];
for (let i = 0; i < 5; i++) {
    images.push(shipImageUrl);
}
for (let i = 0; i < 11; i++) {
    images.push(seaImageUrl);
}
//shuffle the images array
images.sort(() => Math.random() - 0.5);
//assign each cell an image from the shuffled array
allCells.forEach((cell, index) => {
    const img = document.createElement('img');
    img.src = images[index];
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.display = 'none'; //hide the image initially
    cell.appendChild(img);
    //add click event listener to reveal the image when a cell is clicked
    let clickCount = 0;
    let shipCount = 0;
    cell.addEventListener('click', () => {
        img.style.display = 'block';
        clickCount++;
        if (img.src === shipImageUrl) {
            shipCount++;
        }
        //check win/lose condition after each click
        if (shipCount === 5 && clickCount <= 8) {
            alert('You Won!');
        } else if (clickCount === 8 && shipCount < 5) {
            alert('You Lost!');
        };
    });
});

/*
Task 4
    Add rules on the page. You can use the following rules:
        Click on the cells to reveal the image hidden behind them.
        There are 5 ships hidden in the game.
        You win if you can find all ships in less than 8 clicks, else you lose. 
*/
//rules section.
const rulesSection = document.createElement('div');
rulesSection.className = 'rules-section';
rulesSection.style.width = '500px';
//apend after heading.
body.insertBefore(rulesSection, gameGridContainer);
//rules heading.
const rulesHeading = document.createElement('h3');
rulesHeading.textContent = 'Game Rules';
rulesSection.appendChild(rulesHeading);
const rulesList = document.createElement('ol');
const rules = [
    'Click on the cells to reveal the image hidden behind them.',
    'There are 5 ships hidden in the game.',
    'You win if you can find all ships in less than 8 clicks, else you lose.'
];
rules.forEach(rule => {
    const listItem = document.createElement('li');
    listItem.style.textAlign = 'left';
    listItem.textContent = rule;
    rulesList.appendChild(listItem);
});
rulesSection.appendChild(rulesList);
//center rules section div.
rulesSection.style.margin = '20px auto';
rulesSection.style.color = 'white';

/*
Task 5
    Add a winning/losing alert.
    It should say You Won! if the user finds all ships in 8 clicks or less. 
    It should say You Lost! if the user fails to find all 5 ships in 8 clicks.
*/
//reset button functionality.
resetButton.addEventListener('click', () => {
    //reset the game by hiding all images
    allCells.forEach(cell => {
        const img = cell.querySelector('img');
        img.style.display = 'none';
    });
    // and reshuffling them.
    images.sort(() => Math.random() - 0.5);
    allCells.forEach((cell, index) => {
        const img = cell.querySelector('img');
        img.src = images[index];
    });
});
//add click event listener to reveal the image when a cell is clicked 
// ***LINE 87***
//*************** The click event listener for each cell is already added in Task 3, which checks the win/lose condition after each click. So, we don't need to add it again here. The winning/losing alert will be triggered based on the conditions defined in that event listener. ***************