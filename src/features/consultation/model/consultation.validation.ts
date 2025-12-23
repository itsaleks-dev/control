export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const phoneRegex = /^\+?\d{9,15}$/;
export const nameRegex = /^[A-Za-zА-Яа-яЇїІіЄєҐґ\s'-]{2,}$/;

export const isValidContact = (value: string) => emailRegex.test(value) || phoneRegex.test(value);
