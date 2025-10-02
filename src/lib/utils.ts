// Utility functions for the flood relief app

export const formatCnic = (value: string): string => {
  const numbers = value.replace(/\D/g, "");
  if (numbers.length <= 5) return numbers;
  if (numbers.length <= 12) return `${numbers.slice(0, 5)}-${numbers.slice(5)}`;
  return `${numbers.slice(0, 5)}-${numbers.slice(5, 12)}-${numbers.slice(12, 13)}`;
};

export const validateCnic = (cnic: string): boolean => {
  return cnic.length === 15; // 13 digits + 2 hyphens
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString();
};
