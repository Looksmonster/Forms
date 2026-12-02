document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('feedbackForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const topicSelect = document.getElementById('topic');
  const otherField = document.getElementById('otherField');
  const otherText = document.getElementById('otherText');
  const messageInput = document.getElementById('message');

  const nameMessage = document.getElementById('nameMessage');
  const emailMessage = document.getElementById('emailMessage');
  const topicMessage = document.getElementById('topicMessage');
  const otherMessage = document.getElementById('otherMessage');
  const messageBox = document.getElementById('messageBox');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Живые проверки
  nameInput.addEventListener('input', () => {
    const name = nameInput.value.trim();
    if (name === '') {
      nameMessage.textContent = 'Name cannot be empty';
      nameMessage.style.color = 'red';
    } else if (/\d/.test(name)) {
      nameMessage.textContent = 'Name cannot contain numbers';
      nameMessage.style.color = 'red';
    } else {
      nameMessage.textContent = '';
    }
  });

  emailInput.addEventListener('input', () => {
    const email = emailInput.value.trim();
    if (email === '') {
      emailMessage.textContent = 'Email cannot be empty';
      emailMessage.style.color = 'red';
    } else if (!emailRegex.test(email)) {
      emailMessage.textContent = 'Invalid email format';
      emailMessage.style.color = 'red';
    } else {
      emailMessage.textContent = '';
    }
  });

  topicSelect.addEventListener('change', () => {
    if (topicSelect.value === '') {
      topicMessage.textContent = 'Please select a topic';
      topicMessage.style.color = 'red';
    } else {
      topicMessage.textContent = '';
    }

    if (topicSelect.value === 'other') {
      otherField.style.display = 'block';
    } else {
      otherField.style.display = 'none';
    }
  });

  otherText.addEventListener('input', () => {
    if (otherText.value.trim() === '') {
      otherMessage.textContent = 'Please specify';
      otherMessage.style.color = 'red';
    } else {
      otherMessage.textContent = '';
    }
  });

  messageInput.addEventListener('input', () => {
    if (messageInput.value.trim() === '') {
      messageBox.textContent = 'Message cannot be empty';
      messageBox.style.color = 'red';
    } else {
      messageBox.textContent = '';
    }
  });

  // Отправка
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    if (nameInput.value.trim() === '' || /\d/.test(nameInput.value)) isValid = false;
    if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value)) isValid = false;
    if (topicSelect.value === '') isValid = false;
    if (topicSelect.value === 'other' && otherText.value.trim() === '') isValid = false;
    if (messageInput.value.trim() === '') isValid = false;

    if (isValid) {
      let text = `Feedback sent!\n`;
      text += `Name: ${nameInput.value}\n`;
      text += `Email: ${emailInput.value}\n`;
      text += `Topic: ${topicSelect.value}\n`;
      if (topicSelect.value === 'other') {
        text += `Specified: ${otherText.value}\n`;
      }
      text += `Message: ${messageInput.value}`;

      alert(text);
      form.reset();
      otherField.style.display = 'none';
    } else {
      alert('Please fill all fields correctly');
    }
  });
});