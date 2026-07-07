const body = document.querySelector('body');
const currencyConverterContainer = document.createElement('div');
currencyConverterContainer.className = 'currency-converter';
body.appendChild(currencyConverterContainer);

// Task 1: 
// Add a heading to the page: Currency Converter.
const heading = document.createElement('h1');
heading.textContent = 'Currency Converter';
currencyConverterContainer.appendChild(heading);

// Label for the input field.
const amountLabel = document.createElement('label');
amountLabel.textContent = 'Enter Amount';
currencyConverterContainer.appendChild(amountLabel);

// Create input field to enter amount.
const amountInput = document.createElement('input');
amountInput.type = 'number';
amountInput.placeholder = '1000';
currencyConverterContainer.appendChild(amountInput);

// Make this field required to ensure the user enters an amount before proceeding.
amountInput.required = true;

// Task 2:
// Add two dropdown menus for selecting currencies:
// Use placeholder options like USD - United States Dollar and INR - Indian Rupee for now.
/*
const currencyOptions = [
    'USD - United States Dollar',
    'INR - Indian Rupee',
    'EUR - Euro', 'GBP - British Pound'
];
*/
const fromCurrency = document.createElement('select');
/*
currencyOptions.forEach(option => {
    const optionElement = document.createElement('option');
    optionElement.textContent = option;
    fromCurrency.appendChild(optionElement);
});
*/
currencyConverterContainer.appendChild(fromCurrency);

const toLabel = document.createElement('label');
toLabel.textContent = 'TO';
currencyConverterContainer.appendChild(toLabel);

const toCurrency = document.createElement('select');
/*
currencyOptions.forEach(option => {
    const optionElement = document.createElement('option');
    optionElement.textContent = option;
    toCurrency.appendChild(optionElement);
});
*/
currencyConverterContainer.appendChild(toCurrency);

// Add a button to perform the conversion .
const convertButton = document.createElement('button');
convertButton.textContent = 'Convert';
currencyConverterContainer.appendChild(convertButton);

// Task 3:
// Apply the Lato font family from Google Fonts for the entire page.
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap';
document.head.appendChild(link);
body.style.fontFamily = 'Lato, sans-serif';

// Set the background color of the page to #f4f4f4 .
body.style.backgroundColor = '#f4f4f4';

// Add a shadow effect to the text.
body.style.textShadow = '1px 1px 2px rgba(0, 0, 0, 0.1)';

// Center-align the content both vertically and horizontally.
body.style.display = 'flex';
body.style.justifyContent = 'center';
body.style.alignItems = 'center';
body.style.minHeight = '100vh';

// Task 4:
// Set the background color of the content section to #F8D800
currencyConverterContainer.style.backgroundColor = '#F8D800';

// Center-align all the text inside the section and set the content section's height to automatically adjust based on the content inside it.
currencyConverterContainer.style.textAlign = 'center';
currencyConverterContainer.style.width = '80%';
currencyConverterContainer.style.height = '65vh';

//Add a slight shadow and round the corners of the section.
currencyConverterContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
currencyConverterContainer.style.borderRadius = '10px';

heading.style.marginTop = '10vh';

amountLabel.style.display = 'block';
amountLabel.style.marginTop = '5vh';
amountLabel.style.marginBottom = '10px';

// center amountInput block
amountInput.style.display = 'block';
amountInput.style.margin = '2% auto';
amountInput.style.width = '45%';
amountInput.style.height = '35px';
amountInput.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
amountInput.style.borderRadius = '10px';

// When the user clicks inside the input, highlight it with a border color of #555.
amountInput.addEventListener('focus', () => {
    amountInput.style.borderColor = '#555';
});

fromCurrency.style.display = 'inline-block';
fromCurrency.style.marginTop = '10px';
fromCurrency.style.height = '35px';
fromCurrency.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
fromCurrency.style.borderRadius = '10px';

// plate toLabel next to the toCurrency dropdown
toLabel.style.display = 'inline-block';
toLabel.style.marginLeft = '10px';
toLabel.style.marginRight = '10px';

toCurrency.style.display = 'inline-block';
toCurrency.style.margin = '0 auto';
toCurrency.style.height = '35px';
toCurrency.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
toCurrency.style.borderRadius = '10px';

convertButton.style.display = 'block';
convertButton.style.margin = '5vh auto';
convertButton.style.backgroundColor = '#007bff';
convertButton.style.color = 'white';
convertButton.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
convertButton.style.borderRadius = '10px';
convertButton.style.height = '35px';
convertButton.style.width = '45%';

// Add result text element
const resultText = document.createElement('p');
resultText.id = 'result';
resultText.style.fontSize = '18px';
resultText.style.fontWeight = 'bold';
resultText.textContent = '100 USD = 8,407.52 INR';
resultText.style.display = 'none';
currencyConverterContainer.appendChild(resultText);

// Add Error message element
const errorText = document.createElement('p');
errorText.id = 'error';
errorText.style.fontSize = '18px';
errorText.style.color = 'red';
errorText.style.fontWeight = 'bold';
errorText.textContent = 'An error occurred, please try again later.';
errorText.style.display = 'none';
currencyConverterContainer.appendChild(errorText);

// Fetch the details like currency name, code, and flag details using the Country List API.
fetch('https://countries.altoal.com/api/v1/metadata.json')
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch country data");
        }
        return response.json();
    })
    .then(data => {
        const countries = Object.values(data.countries);
        // Do something with the countries data
        countries.forEach(country => {
            //populate the dropdowns with the currency information
            // skip if already added
            if (!fromCurrency.options.namedItem(country.currency.code)) {
                fromCurrency.options.add(new Option(`${country.currency.code} - ${country.currency.name}`, country.currency.code));
            }
            if (!toCurrency.options.namedItem(country.currency.code)) {
                toCurrency.options.add(new Option(`${country.currency.code} - ${country.currency.name}`, country.currency.code));
            }
        });
    })
    .catch(error => {
        console.error('Error fetching country data:', error);
    });

// when a user clicks on the Convert button, extract and log the selected currencies    
convertButton.addEventListener('click', () => {
    // Use fromCurrency and toCurrency variables to represent the user-selected currencies in the API request.
    const fromCurrencyCode = fromCurrency.value;
    const toCurrencyCode = toCurrency.value;
    var exchangeAPI = `https://v6.exchangerate-api.com/v6/539d0eb20dd0b83f179814d6/latest/${fromCurrencyCode}`;

    fetch(exchangeAPI)
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch exchange rate data");
        }
        return response.json();
    })
    .then(data => {
        // Do something with the exchange rate data
        // Perform the conversion using the exchange rate data
        const exchangeRate = data.conversion_rates[toCurrencyCode];
        // Perform the conversion using the exchange rate data
        const amount = parseFloat(amountInput.value);
        if (!isNaN(amount)) {
            const convertedAmount = amount * exchangeRate;
            resultText.textContent = `${amount} ${fromCurrencyCode} = ${convertedAmount.toFixed(2)} ${toCurrencyCode}`;
            resultText.style.display = 'block';
            errorText.style.display = 'none';
        }
    })
    .catch(error => {
        errorText.style.display = 'block';
        resultText.style.display = 'none';
        console.error('Error fetching exchange rate data:', error);
    });
});