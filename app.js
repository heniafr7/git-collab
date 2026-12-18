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
