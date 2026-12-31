import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// clsx aceita condicionais ({ 'classe': cond }, arrays, undefined); twMerge resolve conflitos do Tailwind.
export const tailwindMerge = (...classes: ClassValue[]) => twMerge(clsx(classes));
