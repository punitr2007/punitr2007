// Port of VerhoeffAlgorithm.kt and AadhaarText.kt from Abhilekh.
const D = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5], [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7], [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3], [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];
const P = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4], [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7], [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

export function validVerhoeff(text: string): boolean {
  const digits = text.replace(/\D/g, '');
  if (digits.length !== 12) return false;
  let c = 0;
  [...digits].reverse().forEach((x, i) => { c = D[c][P[i % 8][Number(x)]]; });
  return c === 0;
}

const NUMBER = /\b([2-9]\d{3})[\s-]?(\d{4})[\s-]?(\d{4})\b/;
const KEYWORDS = ['आधार', 'aadhaar', 'uid', 'government of india', 'भारत सरकार', 'dob', 'जन्म', 'male', 'female', 'पुरुष', 'महिला', 'enrollment'];

/** What the app does with the first number on a page. */
export function check(text: string): 'none' | 'masked' | 'review' {
  const match = text.match(NUMBER);
  if (!match) return 'none';
  const lower = text.toLowerCase();
  return KEYWORDS.some((k) => lower.includes(k)) || validVerhoeff(match[0]) ? 'masked' : 'review';
}
