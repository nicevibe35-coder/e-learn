import { subjectsColors } from "@/constants";

export type ClassValue = string | number | boolean | null | undefined;

export function cn(...inputs: ClassValue[]) {
  return inputs.filter((v) => typeof v === "string" && v.trim().length > 0).join(" ");
}

export const getSubjectColor = (subject: string) => {
  return subjectsColors[subject as keyof typeof subjectsColors] ?? "#E5E7EB";
};
