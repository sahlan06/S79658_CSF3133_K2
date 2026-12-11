
/* KAMPUSFIT MEMBERSHIP FORM PROGRESS BAR */

// Select all four required form fields
const formFields = document.querySelectorAll(
    "#membership-form input, #membership-form select"
);

// Select progress bar elements
const progressBar = document.getElementById("progress-bar");

const progressText = document.getElementById("progress-text");

const progressMessage = document.getElementById("progress-message");

const progressTrack = document.getElementById("progress-track");


// FUNCTION TO UPDATE PROGRESS
function updateProgress() {

    let completedFields = 0;

    // Check how many fields have been filled
    formFields.forEach(function(field) {

        if (field.value.trim() !== "") {

            completedFields++;

        }

    });

    // Each field represents 25%
    let percentage = completedFields * 25;

    // Update progress bar width
    progressBar.style.width = percentage + "%";

    // Display percentage text
    progressText.textContent = percentage + "% completed";

    // Update accessibility value
    progressTrack.setAttribute(
        "aria-valuenow",
        percentage
    );

    // Display message when all fields are completed
    if (percentage === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }

}


/* ADD EVENTS TO ALL FOUR FIELDS */

// Update progress when the user types or selects an option
formFields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


/* MEMBERSHIP FORM SUBMISSION */

const membershipForm = document.getElementById("membership-form");

membershipForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Check that all required fields are valid
    if (membershipForm.checkValidity()) {

        alert("Thank you for joining KampusFit Club!");

        // Clear all form fields
        membershipForm.reset();

        // Reset progress bar
        updateProgress();

    }

});
