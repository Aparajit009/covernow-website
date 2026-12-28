// Set this to the URL that receives enquiries (your CRM, form service or server).
// While it is empty, the form asks visitors to email instead of pretending to send.
const ENDPOINT = '';

const form = document.getElementById('enquiry');
const sent = document.getElementById('sent');
const error = document.getElementById('form-error');
const topics = [...form.querySelectorAll('button[data-ref]')];

function pick(button) {
  topics.forEach((t) => t.setAttribute('aria-pressed', String(t === button)));
  form.elements.topic.value = button.textContent.trim();
  document.getElementById('ref-label').textContent = button.dataset.ref;
}
topics.forEach((t) => t.addEventListener('click', () => pick(t)));

function fail(message) {
  error.textContent = message;
  error.hidden = false;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  error.hidden = true;
  if (!ENDPOINT) {
    fail('This form is not connected yet. Please email sales@covernowinsurance.in.');
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    const response = await fetch(ENDPOINT, { method: 'POST', body: new FormData(form) });
    if (!response.ok) throw new Error(String(response.status));
    form.hidden = true;
    sent.hidden = false;
  } catch {
    fail('Sorry, your request was not sent. Please try again or email sales@covernowinsurance.in.');
  } finally {
    submit.disabled = false;
  }
});

document.getElementById('again').addEventListener('click', () => {
  form.reset();
  pick(topics[0]);
  sent.hidden = true;
  form.hidden = false;
});
