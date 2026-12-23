import { existsSync } from 'node:fs';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const hasResume = existsSync('public/resume.pdf');
export const person = {
  name: 'Punit Ranjan',
  email: 'punitr2007@gmail.com',
  github: 'https://github.com/punitr2007',
  linkedin: 'https://www.linkedin.com/in/punit-ranjan-53088028a',
};
