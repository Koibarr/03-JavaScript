const body = document.querySelector('body');

// Styling the body and content container
body.style.backgroundImage = 'url("https://ik.imagekit.io/d9mvewbju/BBA-NeetoSite-and-Project-Resources/password-generator-container_tarSlyutN.png?updatedAt=1730755103984")';
body.style.font = 'Arial, sans-serif';

// content should be centered both horizontally and vertically with sufficient space around it.
body.style.display = 'flex';
body.style.flexDirection = 'column';
body.style.alignItems = 'center';
body.style.justifyContent = 'center';
body.style.minHeight = '100vh';

const contentContainer = document.createElement('div');
    const passwordGeneratorContainer = document.createElement('div');
        // style the password generator container.
        passwordGeneratorContainer.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
        passwordGeneratorContainer.style.padding = '20px';
        passwordGeneratorContainer.style.borderRadius = '10px';
        passwordGeneratorContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';

        // Password Generator Heading
        const pgHeading = document.createElement('h1');
            pgHeading.textContent = 'Password Generator';
        passwordGeneratorContainer.appendChild(pgHeading);

        // Input box for generated password
        const passwordDisplaySection = document.createElement('div');
            //Style password display section
            passwordDisplaySection.style.backgroundColor = '#f4f4f4';
            passwordDisplaySection.style.display = 'flex';
            passwordDisplaySection.style.alignItems = 'center';
            passwordDisplaySection.style.justifyContent = 'space-between';
            passwordDisplaySection.style.padding = '20px';
            passwordDisplaySection.style.borderRadius = '5px';
            passwordDisplaySection.style.marginBottom = '25px';

            // Input box for generated password
            const passwordDisplayBox = document.createElement('input');
                passwordDisplayBox.setAttribute('type', 'text');
                passwordDisplayBox.setAttribute('readonly', 'true');
                passwordDisplayBox.setAttribute('id', 'generated-password');
                // Style the input box
                passwordDisplayBox.style.width = '300px';
                passwordDisplayBox.style.marginRight = '10px';
                passwordDisplayBox.style.border = 'none';
                passwordDisplayBox.style.outline = 'none';
                passwordDisplayBox.style.backgroundColor = 'transparent';
                // The input element should takes up most of the space, about 70% of the total width, so there's plenty of room to enter text.
                passwordDisplayBox.style.flex = '1';
            passwordDisplaySection.appendChild(passwordDisplayBox);

            // Button to generate password
            const pgButton = document.createElement('button');
                pgButton.textContent = 'Copy Password';

                // style the button
                pgButton.style.backgroundColor = '#4CAF50';
                pgButton.style.color = 'white';
                pgButton.style.borderRadius = '5px';
                pgButton.style.border = 'none';
                pgButton.style.padding = '10px 20px';
                pgButton.style.cursor = 'pointer';
                pgButton.style.fontSize = '16px';

                // Event listeners for button hover effect
                pgButton.addEventListener('mouseover', () => {
                    pgButton.style.backgroundColor = '#45a049';
                });

                pgButton.addEventListener('mouseout', () => {
                    pgButton.style.backgroundColor = '#4CAF50';
                });
            passwordDisplaySection.appendChild(pgButton);

        passwordGeneratorContainer.appendChild(passwordDisplaySection);
        // Slider for password length
        const pgSliderContainer = document.createElement('div');
            pgSliderContainer.style.textAlign = 'center';
            pgSliderContainer.style.marginBottom = '20px';

            //slider paragraph
            const pgSliderParagraph = document.createElement('p');
                pgSliderParagraph.textContent = 'Use the slider and select options to lengthen your password and strengthen your security. Password Length (6-24) total characters.';
            pgSliderContainer.appendChild(pgSliderParagraph);
            
            // Slider label
            const pgSliderLabel = document.createElement('label');
                pgSliderLabel.textContent = 'Total Characters: ';
                pgSliderLabel.style.display = 'inline-block';
            pgSliderContainer.appendChild(pgSliderLabel);

            // slider to adjust the password length.
            const pgSlider = document.createElement('input');
                pgSlider.setAttribute('type', 'range');
                pgSlider.setAttribute('min', '6');
                pgSlider.setAttribute('max', '24');
                pgSlider.setAttribute('value', '9');
            pgSliderContainer.appendChild(pgSlider);

            // Display the current value of the slider (password length) next to it.
            const pgSliderValue = document.createElement('span');
                pgSliderValue.textContent = pgSlider.value;
                pgSlider.addEventListener('input', () => {
                    pgSliderValue.textContent = pgSlider.value;
                });
                pgSliderValue.style.display = 'inline-block';
                pgSliderValue.style.fontWeight = 'bold';
            pgSliderContainer.appendChild(pgSliderValue);
        passwordGeneratorContainer.appendChild(pgSliderContainer);
    contentContainer.appendChild(passwordGeneratorContainer);
    
    // Checkboxes for character options.
    const pgCheckboxContainer = document.createElement('div');
    // The checkboxes should be spread evenly across the width of the section.
    pgCheckboxContainer.style.display = 'flex';
    pgCheckboxContainer.style.justifyContent = 'space-between';
    pgCheckboxContainer.style.marginBottom = '15px';
    pgCheckboxContainer.style.marginTop = '25px';
    pgCheckboxContainer.style.flexWrap = 'wrap'; // Allow wrapping for smaller screens

        // Numbers checkbox
        const pgNumbersCheckboxContainer = document.createElement('div');
            const pgNumbersCheckbox = document.createElement('input');
                pgNumbersCheckbox.setAttribute('type', 'checkbox');
                pgNumbersCheckbox.setAttribute('id', 'numbers');
                pgNumbersCheckbox.checked = true;
            pgNumbersCheckboxContainer.appendChild(pgNumbersCheckbox);
        
            const pgNumbersLabel = document.createElement('label');
                pgNumbersLabel.setAttribute('for', 'numbers');
                pgNumbersLabel.textContent = 'Include Numbers';
            pgNumbersCheckboxContainer.appendChild(pgNumbersLabel);
        pgCheckboxContainer.appendChild(pgNumbersCheckboxContainer);
        
        // Include Letters Checkbox
        const pgLettersCheckboxContainer = document.createElement('div');
            const pgLettersCheckbox = document.createElement('input');
                pgLettersCheckbox.setAttribute('type', 'checkbox');
                pgLettersCheckbox.setAttribute('id', 'letters');
                pgLettersCheckbox.checked = true;
            pgLettersCheckboxContainer.appendChild(pgLettersCheckbox);
        
            const pgLettersLabel = document.createElement('label');
                pgLettersLabel.setAttribute('for', 'letters');
                pgLettersLabel.textContent = 'Include Letters';
            pgLettersCheckboxContainer.appendChild(pgLettersLabel);
        pgCheckboxContainer.appendChild(pgLettersCheckboxContainer);

        // include Mixed-Case Checkbox
        const pgMixedCaseCheckboxContainer = document.createElement('div');
            const pgMixedCaseCheckbox = document.createElement('input');
                pgMixedCaseCheckbox.setAttribute('type', 'checkbox');
                pgMixedCaseCheckbox.setAttribute('id', 'mixed-case');
                pgMixedCaseCheckbox.checked = true;
            pgMixedCaseCheckboxContainer.appendChild(pgMixedCaseCheckbox);
        

            const pgMixedCaseLabel = document.createElement('label');
                pgMixedCaseLabel.setAttribute('for', 'mixed-case');
                pgMixedCaseLabel.textContent = 'Include Mixed Case';
            pgMixedCaseCheckboxContainer.appendChild(pgMixedCaseLabel);
        pgCheckboxContainer.appendChild(pgMixedCaseCheckboxContainer);

        // Include Punctuation Checkbox
        const pgPunctuationCheckboxContainer = document.createElement('div');
            const pgPunctuationCheckbox = document.createElement('input');
                pgPunctuationCheckbox.setAttribute('type', 'checkbox');
                pgPunctuationCheckbox.setAttribute('id', 'punctuation');
                pgPunctuationCheckbox.checked = true;
            pgPunctuationCheckboxContainer.appendChild(pgPunctuationCheckbox);
        

            const pgPunctuationLabel = document.createElement('label');
                pgPunctuationLabel.setAttribute('for', 'punctuation');
                pgPunctuationLabel.textContent = 'Include Punctuation';
            pgPunctuationCheckboxContainer.appendChild(pgPunctuationLabel);
        pgCheckboxContainer.appendChild(pgPunctuationCheckboxContainer);
    passwordGeneratorContainer.appendChild(pgCheckboxContainer);

    // First Information section
    const firstInformationSection = document.createElement('div');
        firstInformationSection.style.display = 'inline-block';
        firstInformationSection.style.width = '45%';
        firstInformationSection.style.marginRight = '5%';
        firstInformationSection.style.verticalAlign = 'top';
        // Information Heading
        const informationHeading = document.createElement('h2');
            informationHeading.textContent = 'Do you use any of these weak passwords?';
        firstInformationSection.appendChild(informationHeading);

        // bullet points for information section.
        const informationList = document.createElement('ul');
            const weakPasswords = [
                'Password',
                '123456',
                'Qwerty',
                'Your name',
            ];

            weakPasswords.forEach(password => {
                const listItem = document.createElement('li');
                    listItem.textContent = password;
                informationList.appendChild(listItem);
            });
        firstInformationSection.appendChild(informationList);
    contentContainer.appendChild(firstInformationSection);

    // Second Information Section
    const secondInformationSection = document.createElement('div');
        secondInformationSection.style.display = 'inline-block';
        secondInformationSection.style.width = '45%';
        secondInformationSection.style.marginRight = '5%';
        secondInformationSection.style.verticalAlign = 'top';
        // Second Information Heading
        const secondInformationHeading = document.createElement('h2');
            secondInformationHeading.textContent = 'Why are those passwords weak?';
        secondInformationSection.appendChild(secondInformationHeading);

        // bullet points for second information section.
        const secondInformationList = document.createElement('ul');
            const weakPasswordReasons = [
               'They\'re easy to guess or crack',
                'If one of your logins is compromised, a hacker can access all your services.',
            ];
            weakPasswordReasons.forEach(reason => {
                const listItem = document.createElement('li');
                    listItem.textContent = reason;
                secondInformationList.appendChild(listItem);
            });
        secondInformationSection.appendChild(secondInformationList);
    contentContainer.appendChild(secondInformationSection);

// container for copy alert. 
const clipBoardAlertContainer = document.createElement('div');
    clipBoardAlertContainer.style.backgroundColor = '#4CAF50';
    clipBoardAlertContainer.style.color = 'white';
    clipBoardAlertContainer.textContent = 'Password copied to clipboard!';
    clipBoardAlertContainer.style.padding = '10px';
    clipBoardAlertContainer.style.margin = '10px';
    clipBoardAlertContainer.style.borderRadius = '5px';
    //place bottom left of the screen.
    clipBoardAlertContainer.style.position = 'fixed';
    clipBoardAlertContainer.style.bottom = '55px';
    clipBoardAlertContainer.style.left = '10px';
    clipBoardAlertContainer.style.display = 'none'; // Hide the clipboard alert by default
body.appendChild(clipBoardAlertContainer);

// container for error alert. 
const errorAlertContainer = document.createElement('div');
    errorAlertContainer.style.backgroundColor = '#e74c3c';
    errorAlertContainer.style.color = 'white';
    errorAlertContainer.textContent = 'Please select at least one checkbox to generate password.';
    errorAlertContainer.style.padding = '10px';
    errorAlertContainer.style.margin = '10px';
    errorAlertContainer.style.borderRadius = '5px';
    //place bottom left of the screen.
    errorAlertContainer.style.position = 'fixed';
    errorAlertContainer.style.bottom = '10px';
    errorAlertContainer.style.left = '10px';
    errorAlertContainer.style.display = 'none'; // Hide the error alert by default
body.appendChild(errorAlertContainer);
body.appendChild(contentContainer);

// generate password when slider value changes or checkboxes are toggled.
function updateCharacterSet() {
    characterSet = '';

    if (pgNumbersCheckbox.checked) {
        characterSet += '0123456789';
    }
    if (pgLettersCheckbox.checked) {
        characterSet += 'abcdefghijklmnopqrstuvwxyz';
    }
    if (pgMixedCaseCheckbox.checked) {
        characterSet += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    }
    if (pgPunctuationCheckbox.checked) {
        characterSet += '!@#$%^&*()_+[]{}|;:,.<>?';
    }
}

// Function to generate a random password based on the selected character set and length.
function generatePassword(length, characterSet) {
    let password = '';
    const characterSetLength = characterSet.length;

    if (characterSetLength === 0) {
        errorAlertContainer.style.display = 'block'; // Show the error alert
        setTimeout(() => {
            errorAlertContainer.style.display = 'none'; // Hide the error alert after 3 seconds
        }, 3000);
        return ''; // Return an empty string if no character set is selected
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characterSetLength);
        password += characterSet[randomIndex];
    }

    return password;
}

// display the initial password when the page loads.
window.addEventListener('load', () => {
    updateCharacterSet();
    const passwordLength = parseInt(pgSlider.value);
    const generatedPassword = generatePassword(passwordLength, characterSet);
    passwordDisplayBox.value = generatedPassword;
});

// slider and checkboxes event listeners to update character set and generate password.
pgSlider.addEventListener('input', () => {
    updateCharacterSet();
    const passwordLength = parseInt(pgSlider.value);
    const generatedPassword = generatePassword(passwordLength, characterSet);
    passwordDisplayBox.value = generatedPassword;
});

pgNumbersCheckbox.addEventListener('change', () => {
    updateCharacterSet();
    const passwordLength = parseInt(pgSlider.value);
    const generatedPassword = generatePassword(passwordLength, characterSet);
    passwordDisplayBox.value = generatedPassword;
});

pgLettersCheckbox.addEventListener('change', () => {
    updateCharacterSet();
    const passwordLength = parseInt(pgSlider.value);
    const generatedPassword = generatePassword(passwordLength, characterSet);
    passwordDisplayBox.value = generatedPassword;
});

pgMixedCaseCheckbox.addEventListener('change', () => {
    updateCharacterSet();
    const passwordLength = parseInt(pgSlider.value);
    const generatedPassword = generatePassword(passwordLength, characterSet);
    passwordDisplayBox.value = generatedPassword;
});

pgPunctuationCheckbox.addEventListener('change', () => {
    updateCharacterSet();
    const passwordLength = parseInt(pgSlider.value);
    const generatedPassword = generatePassword(passwordLength, characterSet);
    passwordDisplayBox.value = generatedPassword;
});

// copy password to clipboard when button is clicked.
pgButton.addEventListener('click', () => {
    const password = passwordDisplayBox.value;
    if (password) {
        navigator.clipboard.writeText(password).then(() => {
            clipBoardAlertContainer.style.display = 'block'; // Show the clipboard alert
            setTimeout(() => {
                clipBoardAlertContainer.style.display = 'none'; // Hide the clipboard alert after 3 seconds
            }, 3000);
        }).catch(err => {
            console.error('Failed to copy password: ', err);
        });
    }
});