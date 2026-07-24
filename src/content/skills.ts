/**
 * Skills, grouped by category.
 * Add or reorder freely — categories render as cards, items as tags.
 */

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["C#", "TypeScript", "JavaScript", "Swift", "SQL", "HTML/CSS"],
  },
  {
    category: "Frameworks & Libraries",
    items: [".NET", "React", "Blazor", "Angular", "Entity Framework"],
  },
  {
    category: "Data & Infrastructure",
    items: ["SQL", "NoSQL", "Redis", "Docker", "REST APIs"],
  },
  {
    category: "ML & Mobile",
    items: ["Core ML", "Apple Vision", "Firebase"],
  },
  {
    category: "DevOps & Testing",
    items: [
      "Azure DevOps",
      "GitHub Actions",
      "Playwright",
      "NUnit / xUnit",
    ],
  },
];
