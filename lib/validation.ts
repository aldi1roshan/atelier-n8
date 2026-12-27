import type { CheckoutForm } from "@/lib/types";

export type FormErrors = Partial<Record<keyof CheckoutForm, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ID_MOBILE = /^(?:\+?62|0)8[1-9]\d{6,10}$/;

export const isEmail = (value: string) => EMAIL.test(value.trim());
export const isIndonesianMobile = (value: string) => ID_MOBILE.test(value.replace(/[\s().-]/g, ""));

/** Normalises any accepted mobile format to "+62 812-3456-7890". */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").replace(/^(62|0)/, "");
  return `+62 ${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`.replace(/-$/, "");
}

export function validateField(field: keyof CheckoutForm, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "fullName":
      return value.length < 3 ? "Enter the recipient’s full name." : undefined;
    case "email":
      if (!value) return "Enter an email address.";
      return isEmail(value) ? undefined : "Check the email address, for example name@example.com.";
    case "phone":
      if (!value) return "Enter an Indonesian mobile number.";
      return isIndonesianMobile(value)
        ? undefined
        : "Use an Indonesian mobile number, for example 0812 3456 7890.";
    case "street":
      return value.length < 8 ? "Enter the street name and house or building number." : undefined;
    case "province":
      return value ? undefined : "Select a province.";
    case "city":
      return value ? undefined : "Enter a city or regency.";
    case "district":
      return value ? undefined : "Enter a district (kecamatan).";
    case "postalCode":
      return /^[1-9]\d{4}$/.test(value) ? undefined : "Enter the five-digit postal code.";
    case "notes":
      return value.length > 200 ? "Keep delivery notes under 200 characters." : undefined;
  }
}

export function validateCheckout(form: CheckoutForm): FormErrors {
  const errors: FormErrors = {};
  for (const field of Object.keys(form) as (keyof CheckoutForm)[]) {
    const message = validateField(field, form[field]);
    if (message) errors[field] = message;
  }
  return errors;
}
