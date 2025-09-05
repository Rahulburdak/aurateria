let isScrolling = false;
let current_trasform = 100;

export const animateYear = (e, slider, top_h1, bottom_h1, bottom_25) => {
  if (isScrolling) return;  
  isScrolling = true;
  e.preventDefault();


  if (e.deltaY > 0) {
    current_trasform = current_trasform - 20;
    slider.style.transform = `translate(${current_trasform}%)`;
    //console.log(`translate(${current_trasform})%`);
  } else if (e.deltaY < 0) {
    current_trasform = current_trasform + 20;
    slider.style.transform = `translate(${current_trasform}%)`;
    //console.log(`translate(${current_trasform})%`);
  }


  setTimeout(() => {
    isScrolling = false;  
    //console.log('still in function');
    
  }, 1000);  
};

const getPosition = (element) => {
    if (!element) return null;
  
    const rect = element.getBoundingClientRect();
  
    return {
      top: rect.top,              
      left: rect.left,           
      bottom: rect.bottom,        
      right: rect.right,          
   
    };
  };