// Get all checkboxes
const checkboxes = document.querySelectorAll('.checkboxeffct');

// Add event listener to each checkbox
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        // Get the parent label element
        const label = this.closest('label');
        
        if (this.checked) {
            // When checkbox is checked, move the label forward
            label.style.animation = 'transX 0.3s forwards';
        } else {
            // When checkbox is unchecked, move the label back
            label.style.animation = 'trans-X 0.3s forwards';
        }
    });
});