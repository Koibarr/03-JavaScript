/*
Task - 01
    Add a heading Sticky Notes at the top.
    Add a text area where the user can type a new note. 
    The placeholder should say Type a new note....
    Add a button with a plus symbol + to add the note once the user is ready.
*/
const body = document.body;
body.style.height = '100vh';
//sticky notes container
const stickyNotesContainer = document.createElement('div');
stickyNotesContainer.className = 'sticky-notes-container';
body.appendChild(stickyNotesContainer);
    //heading
const headingStickyNotes = document.createElement('h1');
headingStickyNotes.textContent = 'Sticky Notes';
stickyNotesContainer.appendChild(headingStickyNotes);
    //text area container
const textAreaContainer = document.createElement('div');
textAreaContainer.className = 'text-area-container';
stickyNotesContainer.appendChild(textAreaContainer);
    //add shadow to text area container.
textAreaContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
        //text area
const stickyNotesTextArea = document.createElement('textarea');
stickyNotesTextArea.placeholder = 'Type a new note...';
textAreaContainer.appendChild(stickyNotesTextArea);
        //remove text area border, remove resize option for text area, remove background, remove selection.
stickyNotesTextArea.style.border = 'none';
stickyNotesTextArea.style.resize = 'none';
stickyNotesTextArea.style.backgroundColor = 'transparent';
stickyNotesTextArea.style.outline = 'none';
//add + button
const stickyNotesButton = document.createElement('button');
stickyNotesButton.textContent = '+';
textAreaContainer.appendChild(stickyNotesButton);

/*
Task - 02
    Set the Arial font for the entire page.
    Center the contents on the page. 
    Add a background color of #f1f1f1, along with a slight shadow effect around the edges.
    Set the 'DM Serif', cursive font as given in the resources for the heading and dark font color of #333.
    Add proper spacing as per the given image.
*/
//Arial Font
body.style.fontFamily = 'Arial, sans-serif';
//Center stickyNotesContainer on the body.
stickyNotesContainer.style.display = 'flex';
stickyNotesContainer.style.flexDirection = 'column';
stickyNotesContainer.style.alignItems = 'center';
stickyNotesContainer.style.margin = '50px auto';
//Background color and shadow
stickyNotesContainer.style.backgroundColor = '#f1f1f1';
stickyNotesContainer.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
//Heading font and color
headingStickyNotes.style.fontFamily = "'DM Serif', cursive";
headingStickyNotes.style.color = '#333';
//Spacing
stickyNotesContainer.style.width = '95%';
stickyNotesContainer.style.height = '90%';
/*
Task - 03
    When the user clicks the + button, create a new sticky note and display it in the notes section.
    Alternate the background colors of the notes between #d1e1ff and #fefffe.
    Each note should have a small X button in the top right corner. When the user clicks this X button, delete the corresponding note.
*/
//Notes section to hold sticky notes
const notesSection = document.createElement('div');
notesSection.className = 'notes-section';
notesSection.width = '100%';
notesSection.style.display = 'flex';
notesSection.style.flexWrap = 'wrap';
notesSection.style.justifyContent = 'center';
notesSection.style.gap = '20px';
stickyNotesContainer.insertBefore(notesSection, textAreaContainer);
//new sticky note
stickyNotesButton.addEventListener('click', () => {
    const stickyNoteText = stickyNotesTextArea.value.trim();
    if (stickyNoteText) {
        const stickyNote = document.createElement('div');
        stickyNote.className = 'sticky-note';
        stickyNote.textContent = stickyNoteText;
        //sticky note size.
        stickyNote.style.width = '300px';
        stickyNote.style.height = '100px';
        //add border shadow to sticky note.
        stickyNote.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
        //Alternate background colors
        const noteCount = document.querySelectorAll('.sticky-note').length;
        stickyNote.style.backgroundColor = noteCount % 2 === 0 ? '#d1e1ff' : '#fefffe';
        //X button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'X';
        deleteButton.className = 'delete-button';
        deleteButton.addEventListener('click', () => {
            stickyNote.remove();
        });
        //deleteButton styled with rounded corners and background color of #e54b3a.
        deleteButton.style.backgroundColor = '#e54b3a';
        deleteButton.style.border = 'none';
        deleteButton.style.borderRadius = '5px';
        deleteButton.style.color = '#fff';
        deleteButton.style.padding = '5px 10px';
        //Position delete button at the top right corner of the sticky note.
        deleteButton.style.position = 'absolute';
        deleteButton.style.top = '5px';
        deleteButton.style.right = '5px';
        stickyNote.appendChild(deleteButton);
        //append sticky note before text area.
        stickyNote.style.position = 'relative';
        notesSection.appendChild(stickyNote);
        //Clear text area
        stickyNotesTextArea.value = '';
    }
});

/*
Task - 04
    Style the text area for adding a new note to be large with a background color of #fefec0
    The stickyNotesButton button ("+" symbol) should be of the color #11ff00 , and it should grow slightly when hovered.
    The "X" button in the top right corner for deleting the note should be styled with rounded corners and background color of #e54b3a
*/
//Large text area with background color
textAreaContainer.style.width = '300px';
textAreaContainer.style.height = '100px';
textAreaContainer.style.backgroundColor = '#fefec0';
textAreaContainer.style.marginTop = '20px';
//style stickyNotesButton color #11ff00.
stickyNotesButton.style.color = '#11ff00';
//clear background and border for stickyNotesButton
stickyNotesButton.style.backgroundColor = 'transparent';
stickyNotesButton.style.border = 'none';
//stickyNotesButton grow slightly when hovered.
stickyNotesButton.addEventListener('mouseover', () => {
    stickyNotesButton.style.transform = 'scale(2)';
});
stickyNotesButton.addEventListener('mouseout', () => {
    stickyNotesButton.style.transform = 'scale(1)';
});
//display stickyNotesButton bottom right of text area.
stickyNotesButton.style.position = 'absolute';
stickyNotesButton.style.bottom = '10px';
stickyNotesButton.style.right = '10px';
stickyNotesButton.style.fontSize = '24px';
textAreaContainer.style.position = 'relative';