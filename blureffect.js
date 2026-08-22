const divsection = document.getElementById('recommendation_section');
const blursection = document.getElementById('recommendation_section_blur_effect');
document.addEventListener('DOMContentLoaded',function(){

    divsection.addEventListener('mouseenter',function(){
            blursection.style.animation = 'scalvisible 0.3s forwards'
    });
    divsection.addEventListener('mouseleave',function(){
        blursection.style.animation = 'scalunvisible 0.3s forwards'

});

});