export function validateContactForm({ name, email, phone, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.';
  if (!phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!/^[+()\d\s.-]{7,20}$/.test(phone)) errors.phone = 'Please enter a valid phone number.';
  if (!message.trim()) errors.message = 'Please tell us a little about how we can help.';
  return errors;
}
