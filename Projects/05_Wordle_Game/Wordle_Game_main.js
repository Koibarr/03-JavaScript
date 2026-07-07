/*
Task 1
    Add the heading Wordle Game at the top of the container.
    Add an input field that accepts up to 5 letters and is auto-focused when the game starts.
    Add a button labelled Submit Guess to submit the entered guess.
*/
const body = document.querySelector('body');

//game container
const gameContainer = document.createElement('div');
gameContainer.className = 'game-container';
body.appendChild(gameContainer);

//heading
const heading = document.createElement('h1');
heading.textContent = 'Wordle Game';
gameContainer.appendChild(heading);

//input field
const inputField = document.createElement('input');
inputField.type = 'text';
inputField.maxLength = 5;
inputField.autofocus = true;
inputField.style.marginTop = '20px';
gameContainer.appendChild(inputField);

//submit button
const submitButton = document.createElement('button');
submitButton.textContent = 'Submit Guess';
gameContainer.appendChild(submitButton);

/*
Task 2
    Use Arial as the font for the game, with a light background color #f4f4f4.
    Center all text on the page.
    The game area should have a white background with a slight border and rounded corners.
*/
body.style.fontFamily = 'Arial, sans-serif';
body.style.backgroundColor = '#f4f4f4';
body.style.textAlign = 'center';

gameContainer.style.backgroundColor = '#fff';
gameContainer.style.border = '1px solid #ccc';
gameContainer.style.borderRadius = '10px';

/*
Task 3
    Create a grid layout for the board with 5 cells per row, with space between each cell.
    Make sure each cell is a square.
*/

//grid container
const gridContainer = document.createElement('div');
gridContainer.className = 'grid-container';
gridContainer.style.display = 'grid';
gridContainer.style.gridTemplateColumns = 'repeat(5, 60px)';
gridContainer.style.gridTemplateRows = 'repeat(6, 60px)';
gridContainer.style.gap = '10px';
gridContainer.style.justifyContent = 'center';
gridContainer.style.marginTop = '20px';
gameContainer.insertBefore(gridContainer, inputField);

//create grid items
for (let i = 0; i < 30; i++) {
    const gridItem = document.createElement('div');
    gridItem.style.width = '60px';
    gridItem.style.height = '60px';
    gridItem.style.backgroundColor = 'white';
    gridItem.style.border = '1px solid black';
    gridItem.style.display = 'flex';
    gridItem.style.alignItems = 'center';
    gridItem.style.justifyContent = 'center';
    gridContainer.appendChild(gridItem);
}

/*
Task 4
    Place a Submit Guess input centered directly below the game board.
    The submit button should be styled with padding and a bold font.
    Add a paragraph below the submit button to display the feedback message.
    To style the feedback message, add a "Congratulations! You guessed the word" as a placeholder text for now.
    The feedback messages should be displayed below the button, bold and easy to read as per the image.
    Remove the placeholder text after styling, as its display is handled later in the functionality.
*/
//submit button styling
submitButton.style.padding = '10px 20px';
submitButton.style.fontWeight = 'bold';
submitButton.style.marginTop = '20px';
submitButton.style.marginLeft = '5px';

//feedback message
const feedbackMessage = document.createElement('p');
feedbackMessage.textContent = '';
feedbackMessage.style.fontWeight = 'bold';
feedbackMessage.style.marginTop = '20px';
gameContainer.appendChild(feedbackMessage);

/*
Task 5
    Initialise the game with a random word by creating an array of words using the NeetoCode with a list of 600 words given in the resources.
    Implement a function to select a random word from the array.
    Use the selected word as the word to be guessed in the game.
    Display the game state after the first guess from the user.
*/
// words array
const words = ["stuff", "rough", "curve", "spine", "tired", "train", "throw", "swipe", "bleed", "cable", "allow", 
    "pound", "onion", "paper", "wheat", "thigh", "theft", "carry", "piano", "dozen", "lover", "jewel", "proud", 
    "gaffe", "wrist", "chord", "funny", "treat", "other", "snack", "small", "admit", "trust", "arise", "reign", 
    "chest", "attic", "groan", "short", "Koran", "press", "steel", "slide", "gloom", "smash", "graze", "marsh", 
    "brain", "sweat", "grain", "charm", "train", "bench", "noble", "wreck", "grass", "leash", "shame", "press", 
    "woman", "trunk", "hobby", "lemon", "alarm", "youth", "match", "flush", "weigh", "clash", "spare", "drink", 
    "gloom", "ghost", "swipe", "craft", "fruit", "plead", "chain", "radio", "worry", "index", "utter", "smile", 
    "trait", "spray", "medal", "prove", "price", "equip", "tough", "dress", "moral", "tribe", "ditch", "carry", 
    "clock", "grief", "abbey", "chest", "quest", "mouth", "arrow", "tribe", "trial", "smile", "floor", "slant", 
    "budge", "sleep", "proof", "blind", "piano", "lover", "agent", "mouse", "cruel", "worth", "north", "shock", 
    "outer", "smash", "track", "large", "frame", "ferry", "metal", "power", "ghost", "weave", "crime", "allow", 
    "panic", "tower", "harsh", "ankle", "check", "solid", "spend", "heart", "cheat", "breed", "donor", "ivory", 
    "onion", "belly", "white", "coast", "voter", "leave", "route", "brink", "urine", "bitch", "feign", "blank", 
    "gloom", "frown", "guide", "salad", "siege", "bench", "leash", "sleep", "brush", "slant", "prize", "exile", 
    "tight", "evoke", "agent", "major", "ample", "fence", "curve", "opera", "rebel", "panel", "raise", "crack", 
    "sharp", "crash", "rough", "pound", "joint", "swell", "sense", "ferry", "ideal", "yearn", "embox", "lunch", 
    "trick", "eject", "mouth", "snake", "stool", "creed", "place", "seize", "burst", "think", "chase", "panel", 
    "faith", "dance", "wheel", "plead", "swarm", "utter", "slide", "shout", "awful", "slime", "spill", "raise", 
    "floor", "sheet", "stand", "ready", "trade", "crash", "outer", "lover", "price", "berry", "witch", "chart", 
    "slump", "robot", "graze", "agent", "state", "knife", "light", "month", "enjoy", "chaos", "brick", "great", 
    "marsh", "treat", "chief", "steam", "orbit", "frown", "reign", "stick", "thigh", "staff", "aloof", "guide", 
    "elite", "lemon", "forum", "front", "steam", "state", "tract", "march", "child", "pause", "money", "tooth", 
    "queue", "lobby", "upset", "wagon", "count", "brand", "amber", "cruel", "power", "basic", "stick", "spoil", 
    "orbit", "relax", "heavy", "stage", "salad", "burst", "alive", "great", "bring", "shape", "attic", "anger", 
    "giant", "raise", "study", "month", "colon", "cycle", "house", "chief", "stock", "reach", "minor"];

//function to select random word
function selectRandomWord() {
    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
}

//selected word for the game
const selectedWord = selectRandomWord();
console.log("Selected Word:", selectedWord); // For testing purposes, you can remove this line in production.
let attemptCount = 0; // To keep track of the number of attempts
//display game state after first guess
submitButton.addEventListener('click', () => {
    const userGuess = inputField.value.toLowerCase();
    if (userGuess.length !== 5) {
        alert('Please enter a 5-letter word.');
        return;
    }
    attemptCount++;
    console.log("Attempt Count:", attemptCount); // For testing purposes, you can remove this line in production.
    //check if the user has used all attempts
    if (attemptCount === 6) {
        feedbackMessage.textContent = `Game over, the word was "${selectedWord}"`;
        inputField.disabled = true;
        submitButton.disabled = true;
    }
    // Here you can add the logic to compare the user's guess with the selected word and update the grid accordingly.
    // For now, we will just clear the input field after submission.
    inputField.value = '';
    //select the row of the grid to display the user's guess
    for (let i = 0; i < gridContainer.children.length; i++) {
        const gridItem = gridContainer.children[i];
        if (gridItem.textContent === '') {
            //display userGuess in the grid, one word per row
            userGuess.split('').forEach((letter, index) => {
                const gridItem = gridContainer.children[i + index];
                gridItem.textContent = letter.toLocaleLowerCase();
                //compare letter with the selected word and update the grid item color accordingly
                if (letter === selectedWord[index]) {
                    gridItem.style.backgroundColor = 'green';
                    gridItem.style.color = 'white';
                } else if (selectedWord.includes(letter)) {
                    gridItem.style.backgroundColor = 'yellow';
                    gridItem.style.color = 'black';
                } else {
                    gridItem.style.backgroundColor = 'gray';
                    gridItem.style.color = 'white';
                }
            });
            break;
        }
        //check if the user's guess is correct
        if (userGuess === selectedWord) {
            feedbackMessage.textContent = 'Congratulations! You guessed the word!';
            inputField.disabled = true;
            submitButton.disabled = true;
        }
    }
});

/*
Task 6
    When the player submits a guess, check if the word is 5 letters long.
    For each letter in the guess, compare it to the target word:
        If the letter is in the correct position, mark the cell as correct and turn the cell green with white text.
        If the letter is in the word but not in the correct position, mark it as present and turn the cell yellow with black text.
        If the letter is not in the word, mark it as absent and turn the cell gray with white text.
*/
// This functionality can be implemented inside the submit button event listener.
// You can compare the user's guess with the selected word and update the grid accordingly.

/*
Task 7
    The game reaches its final state either by the user guessing the word correctly or by using all the allowed attempts.
    If the word is guessed correctly, a success message, Congratulations! You guessed the word! is displayed, and input is disabled.
*/
// This functionality can also be implemented inside the submit button event listener.

/*
Task 8
    If all attempts are used, a game-over message, Game over, the word was "correct word" is displayed along with the correct word, and input is disabled.
*/