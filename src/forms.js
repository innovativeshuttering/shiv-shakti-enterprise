const SITE = 'https://www.innovativescaffolding.com/';

export function searchSubmit(e) {
  e.preventDefault();
  const q = e.currentTarget.querySelector('input[type="text"]').value.trim();
  if (q) window.location.href = `${SITE}search.html?ss=${encodeURIComponent(q)}`;
}

// Validates only. Connect your own backend or email service here to receive enquiries.
export function enquirySubmit(e) {
  e.preventDefault();
  const fields = [...e.currentTarget.querySelectorAll('input:not([type="hidden" i]):not([type="submit"]), textarea')];
  const phone = fields.find((f) => /mobile|phone/i.test(`${f.name} ${f.placeholder}`));
  if (phone && !/^[6-9]\d{9}$/.test(phone.value.trim())) {
    alert('Please enter a valid 10-digit mobile number.');
    phone.focus();
    return;
  }
  alert('Your details are valid, but sending is not connected yet, so nothing was sent.');
}
