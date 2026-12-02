document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const otpForm = document.getElementById('otpForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const otpInput = document.getElementById('otp');
  const emailMessage = document.getElementById('emailMessage');
  const passwordMessage = document.getElementById('passwordMessage');
  const otpMessage = document.getElementById('otpMessage');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Живые проверки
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

  passwordInput.addEventListener('input', () => {
    const password = passwordInput.value.trim();
    if (password === '') {
      passwordMessage.textContent = 'Password cannot be empty';
      passwordMessage.style.color = 'red';
    } else if (password.length < 6) {
      passwordMessage.textContent = 'Password must be at least 6 characters';
      passwordMessage.style.color = 'red';
    } else {
      passwordMessage.textContent = '';
    }
  });

  otpInput.addEventListener('input', () => {
    const otp = otpInput.value.trim();
    if (otp === '') {
      otpMessage.textContent = 'Code cannot be empty';
      otpMessage.style.color = 'red';
    } else if (!/^\d{6}$/.test(otp)) {
      otpMessage.textContent = 'Enter a 6-digit code';
      otpMessage.style.color = 'red';
    } else {
      otpMessage.textContent = '';
    }
  });

  // Шаг 1: Логин
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value)) {
      isValid = false;
    }

    if (passwordInput.value.trim().length < 6) {
      isValid = false;
    }

    if (isValid) {
      loginForm.style.display = 'none';
      otpForm.style.display = 'block';
    }
  });

  // Шаг 2: OTP
  otpForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const otp = otpInput.value.trim();

    if (!/^\d{6}$/.test(otp)) {
      return;
    }

    alert(`Login successful!\nEmail: ${emailInput.value}\nCode: ${otp}`);
    otpForm.reset();
    loginForm.reset();
    otpForm.style.display = 'none';
    loginForm.style.display = 'block';
  });
});