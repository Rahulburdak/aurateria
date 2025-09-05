export const findPosition = (element)=>{
    const rect = element.getBoundingClientRect();
    // console.log(rect);
    
    return {
        top : rect.top,
        left : rect.left,
        right : rect.right,
        bottom : rect.bottom
    }
}