// Add any interactivity if needed later
document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form submission

    // Collect form data
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const contact = document.getElementById('contact').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Display the collected data (For testing purposes)
    alert(`Feedback Submitted:\n\nFirst Name: ${firstName}\nLast Name: ${lastName}\nGender: ${gender}\nContact: ${contact}\nEmail: ${email}\nMessage: ${message}`);
});