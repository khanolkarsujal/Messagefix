
/* ==================================
   TODO: DOM ELEMENTS
================================== */

// TODO: Get message textarea element
// TODO: Get Fix My Message button
// TODO: Get corrected output container
// TODO: Get Copy button
// TODO: Get character counter
// TODO: Get loading indicator
// TODO: Get error message container

const messageinputbox = document.querySelector("#user-message")
const fixbtn = document.querySelector("#fix-btn")
const correctmessagebox = document.querySelector(".correct-message")
const copybtn = document.querySelector("#copy-btn")
const correcttext = document.querySelector("#correct-text")
const textarea = document.querySelector("#text")

/* ==================================
   TODO: CHARACTER COUNTER
================================== */

// TODO: Listen for textarea input
// TODO: Update character count whenever user types

textarea.addEventListener("input" ,()=>{
   fixbtn.disabled = textarea.value.trim() === "";
})

function showResponse(text){
   correcttext.textContent = text ;
   copybtn.disabled = false;
}

copybtn.addEventListener("click" , async ()=>{
   await navigator.clipboard.writeText(correcttext.textContent);

   copybtn.textContent = "Copied";
});

fixbtn.addEventListener("click", async () => {
  const res = await fetch("http://localhost:8000/fix", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: textarea.value.trim() }),
  });
  const data = await res.json();
  showResponse(data.fixed);
});

/* ==================================
   TODO: MESSAGE VALIDATION
================================== */

// TODO: Check whether the input is empty
// TODO: Show an error if the user submits an empty message
// TODO: Validate maximum allowed message length


/* ==================================
   TODO: FIX MY MESSAGE BUTTON
================================== */

// TODO: Add click event listener
// TODO: Get the original message
// TODO: Validate the message before processing
// TODO: Hide previous errors and output
// TODO: Show loading indicator
// TODO: Disable button while processing


/* ==================================
   TODO: BACKEND API CONNECTION
================================== */

// TODO: Send POST request to Python backend
// TODO: API endpoint: /api/correct
// TODO: Send original message as JSON
// TODO: Receive corrected message from backend
// TODO: Handle unsuccessful API responses
// TODO: Handle network errors


/* ==================================
   TODO: DISPLAY CORRECTED MESSAGE
================================== */

// TODO: Display corrected message
// TODO: Show output container after success
// TODO: Use textContent to display AI output safely


/* ==================================
   TODO: COPY FUNCTIONALITY
================================== */

// TODO: Add click event listener to Copy button
// TODO: Copy corrected message using Clipboard API
// TODO: Show "Copied!" confirmation
// TODO: Handle clipboard errors


/* ==================================
   TODO: LOADING AND ERROR HANDLING
================================== */

// TODO: Show loading state during API request
// TODO: Hide loading state after request finishes
// TODO: Display friendly error messages
// TODO: Re-enable button after processing


/* ==================================
   TODO: INITIALIZATION
================================== */

// TODO: Initialize character counter
// TODO: Set initial UI state
