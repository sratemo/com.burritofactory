export type CateringFormValues = {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  eventSize: string;
  message: string;
};

export type CateringField = keyof CateringFormValues;

export type CateringValidationErrors = Partial<
  Record<CateringField, string>
>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9()+\-\s.]{7,24}$/;

const todayIsoDate = (): string => new Date().toISOString().split("T")[0] ?? "";

export const getInitialCateringValues = (): CateringFormValues => ({
  name: "",
  phone: "",
  email: "",
  eventDate: "",
  eventSize: "",
  message: "",
});

export const validateCateringValues = (
  values: CateringFormValues
): CateringValidationErrors => {
  const errors: CateringValidationErrors = {};
  const normalizedName = values.name.trim();
  const normalizedPhone = values.phone.trim();
  const normalizedEmail = values.email.trim();
  const normalizedMessage = values.message.trim();
  const normalizedEventSize = Number(values.eventSize);

  if (normalizedName.length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!PHONE_REGEX.test(normalizedPhone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.eventDate) {
    errors.eventDate = "Please choose an event date.";
  } else if (values.eventDate < todayIsoDate()) {
    errors.eventDate = "Event date cannot be in the past.";
  }

  if (!Number.isFinite(normalizedEventSize) || normalizedEventSize < 1) {
    errors.eventSize = "Please enter the expected number of guests.";
  }

  if (normalizedMessage.length < 10) {
    errors.message = "Please share a few details about your event.";
  }

  return errors;
};

export const hasCateringErrors = (errors: CateringValidationErrors): boolean =>
  Object.values(errors).some(Boolean);

