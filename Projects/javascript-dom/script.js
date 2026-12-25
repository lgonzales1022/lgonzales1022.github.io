/**
 * Assignment 14: Building a Dynamic Web Page Using JavaScript and DOM Manipulation
 * @author Leonardo Gonzales
 * @version 1.0
 * Institution: Willis College
 * Date: December 24, 2026
 * @description Demonstrates dynamic element creation, modification, removal,
 * styling, replacement, input validation and event handling.
 */

// ==========================================================
// TASK 1: MODIFY HEADER TEXT
// ==========================================================
/**
 * Changes the main heading using querySelector and textContent.
 * @function changeHeader
 * @returns {void}
 */
function changeHeader() {
    // Select the first heading and replace its text.
    const header = document.querySelector("h1");
    header.textContent = "Welcome to My Dynamic Web Page!";
}
// Register the click event for the Change Header button.
const changeHeaderButton = document.getElementById("changeHeader");
changeHeaderButton.addEventListener("click", changeHeader);

// ==========================================================
// TASK 2: ADD SEQUENTIALLY NUMBERED PARAGRAPHS
// ==========================================================
// Maintain the number of paragraphs created during this page session.
let paragraphCount = 0;
/**
 * Creates and appends a sequentially numbered paragraph.
 * @function addParagraph
 * @returns {void}
 */
function addParagraph() {
    const content = document.getElementById("content");
    // Increment the counter before creating the new element.
    paragraphCount++;
    const newParagraph = document.createElement("p");
    // Insert the counter value using a template literal.
    newParagraph.textContent = `This is paragraph number ${paragraphCount}.`;
    // Append the paragraph to the content container.
    content.appendChild(newParagraph);
}
const addParagraphButton = document.getElementById("addParagraph");
addParagraphButton.addEventListener("click", addParagraph);

// ==========================================================
// TASK 3: REMOVE ALL CONTENT
// ==========================================================
/**
 * Removes all child nodes from the content container without resetting the counter.
 * @function removeContent
 * @returns {void}
 */
function removeContent() {
    const content = document.getElementById("content");
    // Remove the first child repeatedly until the container is empty.
    while (content.firstChild) {
        content.removeChild(content.firstChild);
    }
}
const removeContentButton = document.getElementById("removeContent");
removeContentButton.addEventListener("click", removeContent);

// ==========================================================
// TASK 4: DYNAMIC LIST MANAGEMENT
// ==========================================================
/**
 * Removes only the specified list item from its parent list.
 * @function removeListItem
 * @param {HTMLLIElement} listItem - The item to remove.
 * @returns {void}
 */
function removeListItem(listItem) {
    const itemList = document.getElementById("itemList");
    // Verify parent ownership before removing the item.
    if (listItem.parentNode === itemList) {
        itemList.removeChild(listItem);
    }
}
/**
 * Validates input and creates a list item with its own Remove button.
 * @function addListItem
 * @returns {void}
 */
function addListItem() {
    const input = document.getElementById("newItem");
    const itemList = document.getElementById("itemList");
    // Trim surrounding whitespace and reject empty input.
    const itemText = input.value.trim();
    if (itemText === "") {
        alert("Please enter a valid list item.");
        input.focus();
        return;
    }
    // Use textContent so user input is treated as plain text, not HTML.
    const listItem = document.createElement("li");
    listItem.textContent = itemText + " ";
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    // Associate this button with its own list item.
    removeButton.addEventListener("click", function () {
        removeListItem(listItem);
    });
    listItem.appendChild(removeButton);
    itemList.appendChild(listItem);
    // Clear the input and restore keyboard focus.
    input.value = "";
    input.focus();
}
const addItemButton = document.getElementById("addItem");
addItemButton.addEventListener("click", addListItem);

// ==========================================================
// TASK 5: MODIFY HTML ELEMENT STYLES
// ==========================================================
/**
 * Changes the introductory paragraph font size to 1.5em and color to blue.
 * @function styleIntroParagraph
 * @returns {void}
 */
function styleIntroParagraph() {
    const introParagraph = document.getElementById("intro");
    // Verify the element exists before applying inline styles.
    if (introParagraph) {
        introParagraph.style.fontSize = "1.5em";
        introParagraph.style.color = "blue";
    }
}
// Apply the styles when the page loads.
styleIntroParagraph();

// ==========================================================
// TASK 6: REPLACE EXISTING PARAGRAPH CONTENT
// ==========================================================
/**
 * Replaces the first paragraph in the content container using replaceChild.
 * @function replaceParagraph
 * @returns {void}
 */
function replaceParagraph() {
    const content = document.getElementById("content");
    const oldParagraph = content.querySelector("p");
    // Replace only when an existing paragraph is available.
    if (oldParagraph) {
        const newParagraph = document.createElement("p");
        newParagraph.textContent = "This paragraph has been replaced using JavaScript.";
        content.replaceChild(newParagraph, oldParagraph);
    }
}
// Execute replacement when the page loads.
replaceParagraph();
