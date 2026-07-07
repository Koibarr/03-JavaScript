//Task 1:
const body = document.querySelector('body');
const calculatorContainer = document.createElement('div');
calculatorContainer.className = 'calculator-container';
body.appendChild(calculatorContainer);

const displayContainer = document.createElement('div');
displayContainer.className = 'display-container';
calculatorContainer.appendChild(displayContainer);
//Set initial display text to 0, which will update as numbers are entered or calculations are performed.
displayContainer.textContent = '0';

//add number buttons from 1 to 9, along with 0
const buttonsContainer = document.createElement('div');
buttonsContainer.className = 'buttons-container';
calculatorContainer.appendChild(buttonsContainer);

const numberButtonsContainer = document.createElement('div');
numberButtonsContainer.className = 'number-buttons-container';
buttonsContainer.appendChild(numberButtonsContainer);
const numberButtonValues = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '='];
numberButtonValues.forEach(value => {
    const button = document.createElement('button');
    button.textContent = value;
    numberButtonsContainer.appendChild(button);
});

//Task 2:
const operationButtonsContainer = document.createElement('div');
operationButtonsContainer.className = 'operation-buttons-container';
buttonsContainer.appendChild(operationButtonsContainer);
const operationValues = ['C', '%', '+', '-', '÷', 'x', 'Del', 'Exp'];
operationValues.forEach(value => {
    const button = document.createElement('button');
    button.textContent = value;
    operationButtonsContainer.appendChild(button);
});

//Set the `Helvetica` font for the entire page.
body.style.fontFamily = 'Helvetica, sans-serif';
body.style.backgroundColor = '#ecf0f1';
body.style.color = '#2d2d2d';

//center calculatorContainer on the body
body.style.display = 'flex';
body.style.justifyContent = 'center';
body.style.alignItems = 'center';
body.style.height = '100vh';
//Give the calculator a snow background color, rounded corners, and a slight shadow.
calculatorContainer.style.backgroundColor = '#f8f9fa';
calculatorContainer.style.borderRadius = '10px';
calculatorContainer.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
calculatorContainer.style.width = '300px';
calculatorContainer.style.height = '325px';

//Make the result display area a bordered box that aligns text to the right so numbers appear neatly.
displayContainer.style.border = '1px solid #ccc';
displayContainer.style.textAlign = 'right';
displayContainer.style.padding = '10px';
displayContainer.style.width = '90%';
displayContainer.style.margin = '20px auto';

//Make each button have padding, a slight shadow, and rounded corners.
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.style.padding = '10px';
    button.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    button.style.borderRadius = '5px';
    button.style.width = '50px';
    button.style.height = '50px';
});

//Make the number buttons lightgray and the action buttons (like +, -, C) palevioletred.
const numberButtons = document.querySelectorAll('.number-buttons-container button');
numberButtons.forEach(button => {
    button.style.backgroundColor = '#dcdcdc';
});

const actionButtons = document.querySelectorAll('.operation-buttons-container button');
actionButtons.forEach(button => {
    button.style.backgroundColor = '#ff69b4';
});

//When hovering over buttons, make them slightly larger, and when clicked, make them shrink slightly.
buttons.forEach(button => {
    button.addEventListener('mouseover', () => {
        button.style.transform = 'scale(1.2)';
    });
    button.addEventListener('mouseout', () => {
        button.style.transform = 'scale(1)';
    });
    button.addEventListener('mousedown', () => {
        button.style.transform = 'scale(0.8)';
    });
    button.addEventListener('mouseup', () => {
        button.style.transform = 'scale(1)';
    });
});

//Task 4:
//Convert the buttons into a 5 x 4 style grid
numberButtonsContainer.style.display = 'grid';
numberButtonsContainer.style.gridTemplateColumns = 'repeat(3, 1fr)';
numberButtonsContainer.style.gridGap = '10px';
numberButtonsContainer.style.marginLeft = '5px';
operationButtonsContainer.style.display = 'grid';
operationButtonsContainer.style.gridTemplateColumns = 'repeat(2, 1fr)';
operationButtonsContainer.style.gridGap = '10px';
operationButtonsContainer.style.marginLeft = '10px';

//move operation buttons to the right of the number buttons
buttonsContainer.style.display = 'flex';
buttonsContainer.style.justifyContent = 'space-between';
buttonsContainer.style.width = '80%';

//task 5
//When a number button is clicked, display the number in the result area.
//If the current display is 0 or if a prior calculation just completed, replace the display with the new number.
let currentDisplay = '0';
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentDisplay === '0' || currentDisplay === 'Error') {
            currentDisplay = button.textContent;
        } else {
            currentDisplay += button.textContent;
        }
        displayContainer.textContent = currentDisplay;
    });
});

//Task 6
//Handle operation button clicks (+, -, ×, ÷, .):
//When an operation button is clicked, store the first number and selected operation.
//Clear the display area so the user can enter the second number for the operation.
//Set up functionality for the equals button (=):
let firstNumber = null;
let selectedOperation = null;
actionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const operation = button.textContent;
        if (operation === 'C') {
            currentDisplay = '0';
            firstNumber = null;
            selectedOperation = null;
        } else if (operation === 'Del') {
            currentDisplay = currentDisplay.slice(0, -1) || '0';
        } else if (operation === 'Exp') {
            try {
                currentDisplay = eval(currentDisplay).toString();
            } catch (error) {
                currentDisplay = 'Error';
            }
        } else {
            firstNumber = parseFloat(currentDisplay);
            selectedOperation = operation;
            currentDisplay = '0';
        }
        displayContainer.textContent = currentDisplay;
    });
});

//Task 7
//Set up functionality for the equals button (=):
//When pressed, perform the calculation based on the selected operation.
//Display the result in the display area.
const equalsButton = document.querySelector('.number-buttons-container button:last-child');
equalsButton.addEventListener('click', () => {
    if (firstNumber !== null && selectedOperation) {
        const secondNumber = parseFloat(currentDisplay);
        let result;
        switch (selectedOperation) {
            case '+':
                result = firstNumber + secondNumber;
                break;
            case '-':
                result = firstNumber - secondNumber;
                break;
            case 'x':
                result = firstNumber * secondNumber;
                break;
            case '÷':
                result = secondNumber !== 0 ? firstNumber / secondNumber : 'Error';
                break;
        }
        currentDisplay = result.toString();
        displayContainer.textContent = currentDisplay;
        firstNumber = null;
        selectedOperation = null;
    }
});