"use server";

export type ContactState = {
  ok: boolean;
  message: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function read(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = read(formData, "name");
  const email = read(formData, "email");
  const phone = read(formData, "phone");
  const interest = read(formData, "interest");
  const message = read(formData, "message");

  if (name.length < 2) {
    return { ok: false, message: "Please enter your full name." };
  }

  if (!emailPattern.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  if (phone && phone.length < 7) {
    return { ok: false, message: "Please enter a valid phone number." };
  }

  if (!interest) {
    return { ok: false, message: "Please choose what you are interested in." };
  }

  if (message.length < 8) {
    return { ok: false, message: "Please add a short message so we can help." };
  }

  return {
    ok: true,
    message:
      "Thank you. Your enquiry has been received. We will reply with information and education only.",
  };
}

export async function submitCallback(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = read(formData, "name");
  const email = read(formData, "email");
  const phone = read(formData, "phone");
  const slot = read(formData, "slot");

  if (name.length < 2) {
    return { ok: false, message: "Please enter your full name." };
  }

  if (!emailPattern.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  if (phone.length < 7) {
    return { ok: false, message: "Please enter a phone number with country code." };
  }

  if (!slot) {
    return { ok: false, message: "Please select a preferred time slot." };
  }

  return {
    ok: true,
    message: "Thank you. We have noted your preferred time and will follow up shortly.",
  };
}
