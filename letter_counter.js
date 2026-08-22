const textarea = document.getElementById('comment_input');

textarea.addEventListener('input', function() {
    const text_length = textarea.value.length; // Use textarea.value to get the content
    if (text_length > 300) {
        console.log(text_length);
        textarea.style.height = '400px';
        textarea.style.transitionDuration = '1s';
    }else{
    textarea.style.height = '100px';
    }
});
