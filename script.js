// Function to check if an element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.documentWidth)
    );
}

// Function to handle scroll animations
function handleScrollAnimations() {
    // Animate section title and description
    const sectionTitle = document.querySelector('.section-title');
    const sectionDescription = document.querySelector('.section-description');
    
    if (sectionTitle && isInViewport(sectionTitle)) {
        sectionTitle.classList.add('visible');
    }
    
    if (sectionDescription && isInViewport(sectionDescription)) {
        sectionDescription.classList.add('visible');
    }
    
    // Animate destination cards
    const destCards = document.querySelectorAll('.dest-card');
    destCards.forEach((card, index) => {
        if (isInViewport(card)) {
            // Add delay based on index for cascade effect
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 200); // 200ms delay between each card
        }
    });
}

// Add scroll event listener
window.addEventListener('scroll', handleScrollAnimations);
// Initial check for elements in viewport
document.addEventListener('DOMContentLoaded', handleScrollAnimations);
