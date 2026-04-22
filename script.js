const form = document.getElementById('profileForm');
const profileCard = document.getElementById('profileCard');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('userName').value;
    const emailInput = document.getElementById('userEmail').value;
    const imageInput = document.getElementById('userImg').files[0];

    console.log(imageInput)

    // Update Text
    document.getElementById('cardName').textContent = nameInput;
    document.getElementById('cardEmail').textContent = emailInput;

    // Handle Image Upload
    if (imageInput) {
        const reader = new FileReader();
        
        reader.onload = function(event) {
            // Set the image src to the file data
            document.getElementById('cardImg').src = event.target.result;
            // Show the card now that data is loaded
            profileCard.style.display = 'flex';
        }

        reader.readAsDataURL(imageInput);
    } else {
        // If no image, just show the card with a default or no image
        profileCard.style.display = 'flex';
    }
});