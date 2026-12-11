
/* AUTOMATIC SLIDESHOW */

let slideIndex = 0;

function showSlides() {

    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";

    }

    // Move to the next slide
    slideIndex++;

    // Return to first slide after the last slide
    if (slideIndex > slides.length) {

        slideIndex = 1;

    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);

}

// Start slideshow
showSlides();



/* VOLUNTEER REGISTRATION PROGRESS BAR */

let progress = 0;

const joinButton = document.getElementById("join");

const resetButton = document.getElementById("reset");

const bar = document.getElementById("bar");

const progressLabel = document.getElementById("progress-label");

const progressTrack = document.getElementById("progress-track");

const message = document.getElementById("message");


// Update progress display
function updateProgress() {

    bar.style.width = progress + "%";

    progressLabel.textContent = progress + "% registered";

    progressTrack.setAttribute(
        "aria-valuenow",
        progress
    );

    // Check if registration is full
    if (progress >= 100) {

        message.textContent = "Registration full!";

        joinButton.disabled = true;

    } else {

        message.textContent = "";

        joinButton.disabled = false;

    }

}


/* JOIN AS VOLUNTEER BUTTON */

joinButton.addEventListener("click", function() {

    if (progress < 100) {

        progress += 10;

        updateProgress();

    }

});


/* RESET BUTTON */

resetButton.addEventListener("click", function() {

    progress = 0;

    updateProgress();

});


/* FAQ COLLAPSIBLE SECTION */

// Select all FAQ buttons
const buttons = document.querySelectorAll(".collapsible");

// Add click event to every FAQ button
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Find the answer panel
        const panel = button.nextElementSibling;

        // Open or close the answer independently
        const isOpen = panel.classList.toggle("open");

        // Update button appearance and accessibility
        button.classList.toggle("active", isOpen);

        button.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

});
