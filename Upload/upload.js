document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('uploadForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const fileInput = document.getElementById('file');
  const commentInput = document.getElementById('comment');

  const nameMessage = document.getElementById('nameMessage');
  const emailMessage = document.getElementById('emailMessage');
  const fileMessage = document.getElementById('fileMessage');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) {
      fileMessage.textContent = 'Please select a file';
      fileMessage.style.color = 'red';
    } else if (!file.type.startsWith('image/')) {
      fileMessage.textContent = 'Only images are allowed';
      fileMessage.style.color = 'red';
    } else {
      fileMessage.textContent = '';
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const file = fileInput.files[0];

    if (nameInput.value.trim() === '' || /\d/.test(nameInput.value)) isValid = false;
    if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value)) isValid = false;
    if (!file || !file.type.startsWith('image/')) isValid = false;

    if (isValid) {
      let text = `Upload successful!\n`;
      text += `Name: ${nameInput.value}\n`;
      text += `Email: ${emailInput.value}\n`;
      text += `File: ${file.name}\n`;
      text += `Comment: ${commentInput.value || '—'}`;

      alert(text);
      form.reset();
    } else {
      alert('Please fill all fields correctly');
    }
  });
});