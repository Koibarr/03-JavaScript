//Task - 01
//Add a heading titled Create an Event Invite.
const heading = document.createElement('h1');
heading.textContent = 'Create an Event Invite';

/*
Task - 02
    Add a form to collect the following details:
        Event name
        Event Date
        Start time
        End time
        Event Description
        Location
    Add a submit button at the end.
*/
//form
const form = document.createElement('form');
form.appendChild(heading);
//eventName
const eventNameLabel = document.createElement('label');
eventNameLabel.textContent = 'Event Name: ';
const eventNameInput = document.createElement('input');
eventNameInput.type = 'text';
eventNameInput.name = 'eventName';
eventNameInput.placeholder = 'Karela JS Meetup';
form.appendChild(eventNameLabel);
form.appendChild(eventNameInput);
form.appendChild(document.createElement('br'));

//eventDate
const eventDateLabel = document.createElement('label');
eventDateLabel.textContent = 'Event Date: ';
const eventDateInput = document.createElement('input');
eventDateInput.type = 'date';
eventDateInput.name = 'eventDate';
form.appendChild(eventDateLabel);
form.appendChild(eventDateInput);
form.appendChild(document.createElement('br'));

//startTime
const startTimeLabel = document.createElement('label');
startTimeLabel.textContent = 'Start Time: ';
const startTimeInput = document.createElement('input');
startTimeInput.type = 'time';
startTimeInput.name = 'startTime';
form.appendChild(startTimeLabel);
form.appendChild(startTimeInput);
form.appendChild(document.createElement('br'));

//endTime
const endTimeLabel = document.createElement('label');
endTimeLabel.textContent = 'End Time: ';
const endTimeInput = document.createElement('input');
endTimeInput.type = 'time';
endTimeInput.name = 'endTime';
form.appendChild(endTimeLabel);
form.appendChild(endTimeInput);
form.appendChild(document.createElement('br'));

//eventDescription
const eventDescriptionLabel = document.createElement('label');
eventDescriptionLabel.textContent = 'Event Description: ';
const eventDescriptionInput = document.createElement('textarea');
eventDescriptionInput.name = 'eventDescription';
eventDescriptionInput.placeholder = 'Brief description of the event';
form.appendChild(eventDescriptionLabel);
form.appendChild(eventDescriptionInput);
form.appendChild(document.createElement('br'));

//location
const locationLabel = document.createElement('label');
locationLabel.textContent = 'Location: ';
const locationInput = document.createElement('input');
locationInput.type = 'text';
locationInput.name = 'location';
locationInput.placeholder = 'Location of the event';
form.appendChild(locationLabel);
form.appendChild(locationInput);
form.appendChild(document.createElement('br'));

//submit button
const submitButton = document.createElement('button');
submitButton.type = 'submit';
submitButton.textContent = 'Create Event';
form.appendChild(submitButton);

document.body.appendChild(form);

/*
Task - 03
    Apply a gradient background that transitions from dark blue #2c3e50 to light blue #3498db.
    The background should fill the entire page.
    Set the font colour to #333
*/
document.body.style.background = 'linear-gradient(to right, #2c3e50, #3498db)';
document.body.style.color = '#333';

/*
Task - 04
    Create a form container with a white background and a slightly rounded shape.
    Add a shadow effect around the container.
    Center the form container on the page.
*/
//form container
const formContainer = document.createElement('div');
formContainer.className = 'form-container';
formContainer.style.backgroundColor = 'white';
formContainer.style.borderRadius = '10px';
formContainer.style.padding = '20px';
formContainer.appendChild(form);
document.body.appendChild(formContainer);
//shadow effect
formContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
//center the container
formContainer.style.margin = '0 auto';
formContainer.style.width = '75%';

/*
Task - 05
    Make the form's heading large and bold with a dark blue color #0d47a1.
    The input fields and text area should have enough spacing around the input text and be slightly rounded.
    Give it a background color  #f3f4f6 and border color of #3498db
*/
//heading
heading.style.fontSize = '24px';
heading.style.fontWeight = 'bold';
heading.style.color = '#0d47a1';
//spacing and rounded corners for input fields and textarea. background color  #f3f4f6 and border color of #3498db
//When clicked, they should have an orange border #ff5722.
const inputFields = form.querySelectorAll('input, textarea');
inputFields.forEach(field => {
    field.style.padding = '10px';
    field.style.borderRadius = '5px';
    field.style.backgroundColor = '#f3f4f6';
    field.style.borderColor = '#3498db';
    field.style.width = '98%';
    field.style.marginBottom = '10px';
    field.addEventListener('click', () => {
        field.style.borderColor = '#ff5722';
    });
});

/*
Task - 06
    The submit button should be large, with a background color of #ff6b00and have rounded corners.
    It should change slightly when hovered over.
    fields and button should fill the width of the form container with some margin on the sides.
    Add all other necessary styles to match the form as shown in the given image.
*/
heading.style.textAlign = 'center';

submitButton.style.fontSize = '18px';
submitButton.style.backgroundColor = '#ff6b00';
submitButton.style.borderRadius = '5px';

submitButton.addEventListener('mouseover', () => {
    submitButton.style.backgroundColor = '#ff5722';
});
submitButton.addEventListener('mouseout', () => {
    submitButton.style.backgroundColor = '#ff6b00';
});
submitButton.style.width = '100%';
submitButton.style.borderRadius = '5px';

/*
Task - 07
    Check if any of the fields are empty
    If any field is missing, display Please fill in all fields and stop further execution.
    Make sure the message is shown above the form and has a close button.
    Style the message as per the given image.
*/
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!eventNameInput.value || !eventDateInput.value || !startTimeInput.value || !endTimeInput.value || !eventDescriptionInput.value || !locationInput.value) {
        const errorMessage = document.createElement('div');
        errorMessage.textContent = 'Please fill in all fields';
        //center
        errorMessage.style.position = 'fixed';
        errorMessage.style.top = '50%';
        errorMessage.style.left = '50%';
        errorMessage.style.transform = 'translate(-50%, -50%)';
        //style
        errorMessage.style.background = 'linear-gradient(to right, #3498db, #9b59b6)';
        errorMessage.style.color = 'white';
        errorMessage.style.padding = '20px';
        errorMessage.style.borderRadius = '5px';
        errorMessage.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
        errorMessage.style.width = '300px';
        errorMessage.style.textAlign = 'center';
        //close button X icon
        const closeButton = document.createElement('span');
        closeButton.textContent = 'x';
        closeButton.style.position = 'absolute';
        closeButton.style.top = '5px';
        closeButton.style.right = '10px';
        closeButton.style.cursor = 'pointer';
        closeButton.style.fontWeight = 'bold';
        closeButton.style.color = 'red';
        errorMessage.appendChild(closeButton);
        document.body.appendChild(errorMessage);
        //close the message when the X icon is clicked
        closeButton.addEventListener('click', () => {
            document.body.removeChild(errorMessage);
        });
    }
});

/*
Task - 08
    When the user submits the form, stop the page from refreshing automatically and hide it from the view.
    Retrieve the following details from the form:
        Event name
        Event date
        Start time
        End time
        Description
        Location
    Create a new section on the page where the event details will be displayed, like a digital invitation.
    Take the information the user entered and add the event details to this section.
    Format it as per the design in the given image.
    Use the border color #e74c3c and white background color with slightly rounder corners.
*/
form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementsByClassName('form-container')[0].style.display = 'none';
    // Retrieve details
    const eventName = eventNameInput.value;
    const eventDate = eventDateInput.value;
    const startTime = startTimeInput.value;
    const endTime = endTimeInput.value;
    const eventDescription = eventDescriptionInput.value;
    const location = locationInput.value;
    // Create invitation section
    const invitationSection = document.createElement('div');
    invitationSection.style.backgroundColor = 'white';
    invitationSection.style.borderColor = '#e74c3c';
    invitationSection.style.borderStyle = 'solid';
    invitationSection.style.borderWidth = '2px';
    invitationSection.style.borderRadius = '10px';
    invitationSection.style.padding = '20px';
    invitationSection.style.marginTop = '20px';
    // Add event details to the section
    const eventDetails = `
        <h1>You're Invited!</h1>
        <h4>TO JOIN THE</h4>
        <h2>${eventName}</h2>
        <p><strong>Date:</strong> ${eventDate}</p>
        <p><strong>Time:</strong> ${startTime} - ${endTime}</p>
        <p><strong>Location:</strong> ${location}</p>
        <p><strong>Description:</strong> ${eventDescription}</p>
    `;
    invitationSection.innerHTML = eventDetails;
    document.body.appendChild(invitationSection);
});