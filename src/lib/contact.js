export const CONTACT_ENDPOINT = "https://getform.io/f/bqonqkzb";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns an object of field -> error message. Empty object means valid. */
export function validateContact({ name = "", email = "", message = "" }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!email.trim()) errors.email = "Enter your email so I can reply.";
  else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Enter an email address like name@example.com.";
  }
  if (message.trim().length < 10) {
    errors.message = "Write a message of at least 10 characters.";
  }
  return errors;
}

export async function sendContact(values, fetchImpl = fetch) {
  const body = new FormData();
  Object.entries(values).forEach(([key, value]) => body.append(key, value));
  const response = await fetchImpl(CONTACT_ENDPOINT, {
    method: "POST",
    body,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`Contact form returned ${response.status}`);
}
