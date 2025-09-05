let currentTransform = 30;
const minTransform = -100;
const maxTransform = 110;
let scrollTimeout;
let isScrolling = false;
let h120_set = false;

export const aboutAnimation = (event, elem, cards = [], h120 , h1Replica) => {
  if (!elem || !h120) return;

  positionOfReplica(h1Replica)

  const delta = event.deltaY > 0 ? -1 : 1;

  if (isScrolling) {
    event.preventDefault();
    return;
  }

  const scrollAmount = 10;
  const nextTransform = currentTransform + delta * scrollAmount;

  if (nextTransform < minTransform || nextTransform > maxTransform) return;

  event.preventDefault();
  isScrolling = true;
  currentTransform = nextTransform;

  // Animate h120 element
  if (delta < 0 && !h120_set ) {
    const firstCard = elem.querySelector('.learn-scroll-card');
    
    const {top , left } = positionOfReplica(h1Replica);
    h120.style.position = 'fixed';
    h120.style.top = top;
    h120.style.left = left;
    h120.style.transition = 'all 0.6s ease';
    h120.classList.add('animate-in');
    h120_set = true;
    
    setTimeout(()=>{
        if (firstCard && !firstCard.contains(h120)) {
            firstCard.prepend(h120);
          }

         
        h120.style.position = 'static';
        h120.style.top = '0';
        h120.style.left = 0;

    }, 700)
  } else if (delta > 0 && h120_set) {

    // moving upside 
    
    h120.classList.remove('animate-in');
    h120.classList.add('animate-out');

    setTimeout(() => {
      if (h120.parentElement) {
        h120.parentElement.removeChild(h120);
      }
      h120.classList.remove('animate-out');
      h120_set = false;
    }, 600);
  }

  // Animate main element scroll
  elem.style.transition = 'transform 0.6s ease';
  elem.style.transform = `translateX(${currentTransform}%)`;

  // Animate card scaling
  cards.forEach((card) => {
    card.style.transition = 'transform 0.3s ease';
    card.style.transform = 'scale(1.05)';
  });

  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    cards.forEach((card) => {
      card.style.transform = 'scale(1)';
    });
    isScrolling = false;
  }, 700);
};


const positionOfReplica = (element)=>{
    const rect = element.getBoundingClientRect();
    const top = rect.top;
    const left = rect.left;
    //console.log(top , left);
    
    return {top , left}
}




