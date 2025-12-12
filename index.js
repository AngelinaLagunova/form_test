const emailInput = document.getElementById('email');
const errorDiv = document.getElementById('emailError');

emailInput.addEventListener('input', () => {
  const value = emailInput.value;

  const emailPattern = /^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (emailPattern.test(value) || value == '') {
    errorDiv.textContent = '';
  } else {
    errorDiv.textContent = 'Некорректный формат email.';
  }
});


const phoneInput = document.getElementById('phone');

phoneInput.addEventListener('input', () => {
  let value = phoneInput.value;

  const digits = value.replace(/\D/g, '');

  const maxLength = 11;
  const trimmedDigits = digits.substring(0, maxLength);

  let formattedNumber = '+7';

  if (trimmedDigits.length > 1) {
    const remainingDigits = trimmedDigits.substring(1);

    const areaCode = remainingDigits.substring(0,3);
    const firstPart = remainingDigits.substring(3,6);
    const secondPart = remainingDigits.substring(6,8);
    const thirdPart = remainingDigits.substring(8,10);

    formattedNumber += ' (' + areaCode;

    if (areaCode.length === 3) {
      formattedNumber += ') ';
    }

    if (firstPart) {
      formattedNumber += firstPart;
    }

    if (firstPart && firstPart.length === 3) {
      formattedNumber += '-';
    }

    if (secondPart) {
      formattedNumber += secondPart;
    }

    if (secondPart && secondPart.length === 2) {
      formattedNumber += '-';
    }

    if (thirdPart) {
      formattedNumber += thirdPart;
    }
  }

  phoneInput.value = formattedNumber;
});


const form = document.querySelector('#feedback-form');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const formData = new FormData(form);

  fetch('/api/feedback/', {
    method: 'POST',
    body: formData,
  })
  .then(response => response.json())
  .then(data => {
    console.log('Ответ сервера:', data);
  })
  .catch(error => {
    console.error('Ошибка:', error);
  });
});