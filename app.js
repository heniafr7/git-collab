// --- 1. Contact Form Handling (ነባሩ ኮድህ) ---
const form = document.querySelector('#contact form');
const nameInput = document.querySelector('#name');

const statusMessage = document.createElement('p');
statusMessage.setAttribute('aria-live', 'polite');
form.insertAdjacentElement('afterend', statusMessage);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  if (!name) {
    statusMessage.textContent = 'Please enter your name first.';
    return;
  }

  statusMessage.textContent = `Thanks, ${name}! Your message is ready to send.`;
  form.reset();
});

// --- 2. Add to Cart Functionality (አዲሱ ኮድ) ---
const cartCountElement = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

let count = 0;

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    count++;
    cartCountElement.textContent = count;

    const productName = button.getAttribute('data-name');

    // ቁልፉ ለ 1 ሰከንድ አረንጓዴ ሆኖ "Added ✓" እንዲል
    const originalText = button.textContent;
    button.textContent = 'Added ✓';
    button.style.backgroundColor = '#10b981';

    setTimeout(() => {
      button.textContent = originalText;
      button.style.backgroundColor = '';
    }, 1000);
  });
});
