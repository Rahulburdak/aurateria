
const handleScroll = (elemArray , currentSlide)=>{
    //console.log(currentSlide , 'currentslide');
    
   
    for(let i = 0 ; i < elemArray.length ; i++){
        if(currentSlide === i+1){
            elemArray[i].style.height = '20px';
            elemArray[i].style.backgroundColor = 'white';
            elemArray[i].style.borderRadius = '5px';
        }
        else{
            elemArray[i].style.height = '5px';
            elemArray[i].style.color = 'grey';
            elemArray[i].style.borderRadius = '50%';
        }
    }
}

export {handleScroll};