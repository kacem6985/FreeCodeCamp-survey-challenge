document.addEventListener('DOMContentLoaded', function() {
    const namePlaceholders = document.querySelectorAll('.plaseholder');

    namePlaceholders.forEach((namePlaceholder) => {
        const helpBox = namePlaceholder.nextElementSibling; 

        namePlaceholder.addEventListener('mouseenter', function() {
            helpBox.style.display = 'block';
            helpBox.style.animation = 'fadeIn 1s forwards';
        });

 
        namePlaceholder.addEventListener('mouseleave', function() {
            helpBox.style.animation = 'fadeOut 1s forwards';
        });

    });
});