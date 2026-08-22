document.addEventListener('DOMContentLoaded',function(){

    const ratingWords = ["Never", "Unlikely", "Maybe", "Probably", "Definitely"];

    function Ratingupdate (sliderID, labelID){
        const lableBOX = document.getElementById('label_box');
        const index = document.getElementById(sliderID).value/25 ;
        document.getElementById(labelID).textContent = ratingWords[index];

        switch (document.getElementById('rating-state').textContent) {
            case 'Never':
                lableBOX.style.backgroundImage = "url('./download (1).jpg')";
                lableBOX.style.animation ='RatingWordEffect 0.3s forwards';
                                addEventListener('animationend', function(){
                    lableBOX.style.animation = '';
                });
                                
                break;
            case 'Unlikely':
                lableBOX.style.backgroundImage = "url('./yellow.jpg')";
                lableBOX.style.filter = "contrast(90%)";
                lableBOX.style.animation ='RatingWordEffect 0.3s forwards';
                                addEventListener('animationend', function(){
                    lableBOX.style.animation = '';
                });
             
                break;
            case 'Maybe':
                lableBOX.style.backgroundImage = "url('./download (2).jpg')";
                lableBOX.style.animation ='RatingWordEffect 0.3s forwards';
                                addEventListener('animationend', function(){
                    lableBOX.style.animation = '';
                });                
                break;
            case 'Probably':
                lableBOX.style.backgroundImage = "url('./darkgreen.jpg')";
                lableBOX.style.animation ='RatingWordEffect 0.3s forwards';
                                addEventListener('animationend', function(){
                    lableBOX.style.animation = '';
                });                
                break;
            case 'Definitely':
                lableBOX.style.backgroundImage = "url('./blue.jpg')";
                lableBOX.style.animation ='RatingWordEffect 0.3s forwards';
                                addEventListener('animationend', function(){
                    lableBOX.style.animation = '';
                });                
                break;
            default:
                lableBOX.style.backgroundColor = 'black';    // Default white
        }
    }

    const ratingringe = document.getElementById('rating-range');
    ratingringe.addEventListener('input',()=>{
        Ratingupdate('rating-range','rating-state')
    });
});
