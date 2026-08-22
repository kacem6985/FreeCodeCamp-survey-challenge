
document.addEventListener('DOMContentLoaded',function(){
    const divsection = document.getElementById('improvment_section');
    const blursection = document.getElementById('improvment_section_blur_effect');
    divsection.addEventListener('mouseenter',function(){
            blursection.style.animation = 'scalvisible 0.3s forwards'
    });
    divsection.addEventListener('mouseleave',function(){
        blursection.style.animation = 'scalunvisible 0.3s forwards'

});

});