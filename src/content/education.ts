/**
 * Education history.
 */

export type Education = {
  id: string;
  school: string;
  degree: string;
  location: string;
  period: string;
  honors: string[];
};

export const education: Education[] = [
  {
    id: "tcnj",
    school: "The College of New Jersey",
    degree: "B.S. Computer Science",
    location: "Ewing, NJ",
    period: "Aug 2021 — May 2025",
    honors: [
      "Cum Laude",
      "Honors Program",
      "Upsilon Pi Epsilon (UPE) Honors",
      "GPA: 3.6 / 4.0",
    ],
  },
];
