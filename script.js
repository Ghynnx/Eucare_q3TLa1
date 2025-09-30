// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('userInfoForm');

    form.addEventListener('submit', function(event) {
        // Prevent the default form submission behavior
        event.preventDefault();

        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // --- Password Confirmation Check ---
        if (password !== confirmPassword) {
            alert("Passwords do not match. Please try again.");
            return; // Stop the function from proceeding
        }

        // --- Gather Form Data for Confirmation ---
        const firstName = document.getElementById('firstName').value;
        const middleName = document.getElementById('middleName').value;
        const lastName = document.getElementById('lastName').value;
        const fullName = `${firstName} ${middleName} ${lastName}`.replace(/\s+/g, ' ').trim();
        const email = document.getElementById('email').value;
        const username = document.getElementById('username').value;
        
        // --- Create a Confirmation Message ---
        const confirmationMessage = `
Please confirm your details:

Full Name: ${fullName}
Email: ${email}
Username: ${username}

Do you want to submit this information?
        `;

        // --- Show Confirmation Dialog ---
        const isConfirmed = confirm(confirmationMessage);

        // --- If User Confirms, Process and Redirect ---
        if (isConfirmed) {
            const photoInput = document.getElementById('photo');
            const file = photoInput.files[0];
            const reader = new FileReader();

            // This function runs after the file has been read
            reader.onload = function(e) {
                // This object will store all the data to be passed to the next page
                const userDetails = {
                    photo: e.target.result, // The image data as a URL
                    fullName: fullName,
                    dob: document.getElementById('dob').value,
                    birthLocation: document.getElementById('birthLocation').value,
                    gender: document.querySelector('input[name="gender"]:checked').value,
                    civilStatus: document.getElementById('civilStatus').value,
                    nationality: document.getElementById('nationality').value,
                    religion: document.getElementById('religion').value,
                    contactNumber: document.getElementById('contactNumber').value,
                    email: email,
                    homeAddress: document.getElementById('homeAddress').value,
                    emergencyName: document.getElementById('emergencyName').value,
                    emergencyRelationship: document.getElementById('emergencyRelationship').value,
                    emergencyNumber: document.getElementById('emergencyNumber').value,
                    username: username
                    // Note: Passwords are NOT included for security
                };

                // Store the data in localStorage to access it on the next page
                localStorage.setItem('userDetails', JSON.stringify(userDetails));

                // Redirect the user to the output page
                window.location.href = 'output.html';
            };

            // If a file was selected, read it. Otherwise, proceed without a photo.
            if (file) {
                reader.readAsDataURL(file); // Reads the file and triggers the 'onload' event
            } else {
                // If no photo, create the userDetails object without the photo property
                 const userDetails = {
                    photo: null, // No photo provided
                    fullName: fullName,
                    dob: document.getElementById('dob').value,
                    birthLocation: document.getElementById('birthLocation').value,
                    gender: document.querySelector('input[name="gender"]:checked').value,
                    civilStatus: document.getElementById('civilStatus').value,
                    nationality: document.getElementById('nationality').value,
                    religion: document.getElementById('religion').value,
                    contactNumber: document.getElementById('contactNumber').value,
                    email: email,
                    homeAddress: document.getElementById('homeAddress').value,
                    emergencyName: document.getElementById('emergencyName').value,
                    emergencyRelationship: document.getElementById('emergencyRelationship').value,
                    emergencyNumber: document.getElementById('emergencyNumber').value,
                    username: username
                };
                localStorage.setItem('userDetails', JSON.stringify(userDetails));
                window.location.href = 'output.html';
            }
        } else {
            // If the user clicks "Cancel", do nothing
            console.log('Submission cancelled by user.');
        }
    });
});