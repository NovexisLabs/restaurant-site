/* NAVIGATION */
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
}


/* RESERVATION FORM */

const reservationForm = document.querySelector('#reservation-form');
const reservationDate = document.querySelector('#reservation-date');

let reservationMessageTimeout;

// Automatically format date as DD/MM/YYYY
if (reservationDate) {
  reservationDate.addEventListener('input', () => {
    const digits = reservationDate.value
      .replace(/\D/g, '')
      .slice(0, 8);

    let formattedDate = digits;

    if (digits.length > 4) {
      formattedDate =
        digits.slice(0, 2) + '/' +
        digits.slice(2, 4) + '/' +
        digits.slice(4);
    } else if (digits.length > 2) {
      formattedDate =
        digits.slice(0, 2) + '/' +
        digits.slice(2);
    }

    reservationDate.value = formattedDate;
    reservationDate.setCustomValidity('');
  });
}

// Validate the entered date
function getReservationDateError(value) {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) {
    return 'Please enter the date as DD/MM/YYYY.';
  }

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  const selectedDate = new Date(year, month - 1, day);

  // Check whether the date actually exists
  if (
    selectedDate.getFullYear() !== year ||
    selectedDate.getMonth() !== month - 1 ||
    selectedDate.getDate() !== day
  ) {
    return 'Please enter a valid calendar date.';
  }

  // Prevent past reservations
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    return 'Please choose today or a future date.';
  }

  return '';
}

if (reservationForm) {
  reservationForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const guestName = document.querySelector('#guest-name').value.trim();
    const message = document.querySelector('#reservation-message');

    // Validate reservation date
    if (reservationDate) {
      const dateError = getReservationDateError(reservationDate.value);

      reservationDate.setCustomValidity(dateError);

      if (dateError) {
        reservationDate.reportValidity();
        return;
      }
    }

    clearTimeout(reservationMessageTimeout);

    message.textContent =
      `Thank you, ${guestName}! Your reservation details have been entered successfully. ` +
      `This is currently a preview. Your request has not been sent.`;

    message.classList.add('is-visible');

    reservationMessageTimeout = setTimeout(() => {
      message.classList.remove('is-visible');
    }, 4500);
  });
}

/* CONTACT FORM */
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const contactName = document.querySelector('#contact-name').value.trim();
    const message = document.querySelector('#contact-message');

    message.textContent =
      `Thank you, ${contactName}! Your message form is working. ` +
      `This is currently a preview. Your message has not been sent.`;

    contactForm.reset();
  });
}