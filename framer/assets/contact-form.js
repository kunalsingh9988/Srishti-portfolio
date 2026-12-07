export function mountContactForm(form) {
  if (!form || form.dataset.contactReady) return () => {};
  form.dataset.contactReady = 'true';
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.contact-form-status');
  let pending = false;
  async function submit(event) {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    const values = new FormData(form);
    if (values.get('_honey')) return;
    pending = true;
    button.disabled = true;
    button.textContent = 'Sending...';
    status.hidden = false;
    status.dataset.state = 'pending';
    status.textContent = 'Sending your message...';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('https://formsubmit.co/ajax/srishtiaggarwal170@gmail.com', {
        method: 'POST', headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: JSON.stringify({...Object.fromEntries(values), _replyto: values.get('email')}), signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || ![true, 'true'].includes(result.success)) throw new Error('Submission was not accepted');
      status.dataset.state = 'success';
      status.textContent = 'Thank you! Your message has been submitted.';
      form.reset();
    } catch {
      status.dataset.state = 'error';
      status.textContent = 'Your message could not be sent. Please try again, or email srishtiaggarwal170@gmail.com.';
    } finally {
      clearTimeout(timeout);
      pending = false;
      button.disabled = false;
      button.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
    }
  }
  form.addEventListener('submit', submit);
  return () => {form.removeEventListener('submit', submit); delete form.dataset.contactReady;};
}
document.querySelectorAll('.srishti-contact-form').forEach(mountContactForm);
