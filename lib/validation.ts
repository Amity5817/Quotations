// GSTIN: 2-digit state code + 10-char PAN + 1 digit + 'Z' + 1 checksum
export const isValidGSTIN = (gstin: string) => {
  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstRegex.test(gstin.toUpperCase());
};

// PAN: 5 letters, 4 digits, 1 letter
export const isValidPAN = (pan: string) => {
  const panRegex = /[A-Z]{5}[0-9]{4}[A-Z]{1}/;
  return panRegex.test(pan.toUpperCase());
};