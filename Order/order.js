document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('name');
    const surnameInput = document.getElementById('surname');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const orderDetails = document.getElementById('orderDetails');

    nameInput.addEventListener('input', () => {
        const name = nameInput.value.trim();
        const nameMessage = document.getElementById('nameMessage');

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
    surnameInput.addEventListener('input', () => {
        const surname = surnameInput.value.trim();
        const surnameMessage = document.getElementById('surnameMessage');

        if (surname === '') {
            surnameMessage.textContent = 'Surname cannot be empty';
            surnameMessage.style.color = 'red';
        } else if (/\d/.test(surname)) {
            surnameMessage.textContent = 'Surname cannot contain numbers';
            surnameMessage.style.color = 'red';
        } else {
            surnameMessage.textContent = '';
        }
    });
    emailInput.addEventListener('input', () => {
        const email = emailInput.value.trim();
        const emailMessage = document.getElementById('emailMessage');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    phoneInput.addEventListener('input', () => {
        const phone = phoneInput.value.trim();
        const phoneMessage = document.getElementById('phoneMessage');
        const phoneRegex = /^\+?\d{10,15}$/;

        if (phone === '') {
            phoneMessage.textContent = 'Phone number cannot be empty';
            phoneMessage.style.color = 'red';
        } else if (!phoneRegex.test(phone)) {
            phoneMessage.textContent = 'Invalid phone number format';
            phoneMessage.style.color = 'red';
        } else {
            phoneMessage.textContent = '';
        }
    })
    const deliveryRadio = document.querySelector('input[value="delivery"]');
    const pickupRadio = document.querySelector('input[value="pickup"]');
    const deliveryFields = document.getElementById('deliveryFields');

    function toggleDeliveryFields() {
        if (deliveryRadio.checked) {
            deliveryFields.style.display = 'block';
        } else {
            deliveryFields.style.display = 'none';
        }
    }

    deliveryRadio.addEventListener('change', toggleDeliveryFields);
    pickupRadio.addEventListener('change', toggleDeliveryFields);

    toggleDeliveryFields();

    const streetInput = document.getElementById('street');
    const houseNumberInput = document.getElementById('houseNumber');
    const streetMessage = document.getElementById('streetMessage');
    const houseMessage = document.getElementById('houseMessage');

    streetInput.addEventListener('input', () => {
        const street = streetInput.value.trim();

        if (street === '') {
            streetMessage.textContent = 'Street cannot be empty';
            streetMessage.style.color = 'red';
        } else {
            streetMessage.textContent = '';
        }
    })
    houseNumberInput.addEventListener('input', () => {
        const houseApartment = houseNumberInput.value.trim();

        if (houseApartment === '') {
            houseMessage.textContent = 'Apartment/House number cannot be empty';
            houseMessage.style.color = 'red';
        } else if (!/^\d+$/.test(houseApartment)) {
            houseMessage.textContent = 'Apartment/House number must be a number';
            houseMessage.style.color = 'red';
        } else {
            houseMessage.textContent = '';
        }
    })
    const form = document.querySelector('form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        // Имя
        if (nameInput.value.trim() === '' || /\d/.test(nameInput.value)) {
            isValid = false;
        }

        // Фамилия
        if (surnameInput.value.trim() === '' || /\d/.test(surnameInput.value)) {
            isValid = false;
        }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value)) {
            isValid = false;
        }

        // Телефон
        const phoneRegex = /^\+?\d{10,15}$/;
        if (phoneInput.value.trim() === '' || !phoneRegex.test(phoneInput.value)) {
            isValid = false;
        }

        // Тип заказа
        const orderType = document.querySelector('input[name="orderType"]:checked');
        if (!orderType) {
            isValid = false;
        }

        // Если Delivery — проверяем улицу и номер
        if (orderType && orderType.value === 'delivery') {
            if (streetInput.value.trim() === '') isValid = false;
            if (houseNumberInput.value.trim() === '' || !/^\d+$/.test(houseNumberInput.value)) isValid = false;
        }

        if (isValid) {
            let message = `Order is placed!\n`;
            message += `Name: ${nameInput.value}\n`;
            message += `Surname: ${surnameInput.value}\n`;
            message += `Email: ${emailInput.value}\n`;
            message += `Phone: ${phoneInput.value}\n`;
            message += `Type: ${orderType.value}\n`;

            if (orderType.value === 'delivery') {
                message += `Street: ${streetInput.value}\n`;
                message += `House Number: ${houseNumberInput.value}\n`;
            }

            message += `Details: ${orderDetails.value}`;

            alert(message);
            form.reset();
            deliveryFields.style.display = 'none';
        } else {
            alert('Please fill all fields correctly');
        }
    });
});