import type { Certification, Training } from "@/types/content";

const dicodingVerifyUrl = (id: string) =>
  `https://www.dicoding.com/certificates/${id}`;

export const awsAcademy = {
  title: "AWS AI Academy 2026",
  program: "Dicoding × AWS Scholarship",
  level: "Level Dasar & Pemula",
  completed: "December 2026",
  focus: [
    "Kiro AI",
    "Agentic AI",
    "Python",
    "Machine Learning",
    "AWS Cloud",
    "Generative AI",
  ],
};

export const awsCertifications: Certification[] = [
  {
    title: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding Indonesia",
    credentialId: "MRZMVWKQ3ZYQ",
    href: dicodingVerifyUrl("MRZMVWKQ3ZYQ"),
  },
  {
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia",
    credentialId: "JMZVLO21QXN9",
    href: dicodingVerifyUrl("JMZVLO21QXN9"),
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    credentialId: "6RPNO7844X2M",
    href: dicodingVerifyUrl("6RPNO7844X2M"),
  },
  {
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    credentialId: "72ZDMJE8JZYW",
    href: dicodingVerifyUrl("72ZDMJE8JZYW"),
  },
];

export const otherCertifications: Certification[] = [
  { title: "Responsive Web Design", issuer: "freeCodeCamp" },
  {
    title: "Pemrograman Go-Lang untuk Pemula sampai Mahir",
    issuer: "Programmer Zaman Now",
  },
  { title: "REST API", issuer: "Programmer Zaman Now" },
  {
    title: "Passed Fullstack Developer Selection & Graduation (Batch 34)",
    issuer: "Dumbways.id",
    href: "https://drive.google.com/file/d/1PjHR_70cjQwTjqyR8oawJKlMXCQ6yjCI/view",
  },
  { title: "Belajar Docker untuk Pemula", issuer: "Codepolitan" },
  { title: "Belajar MongoDB untuk Pemula", issuer: "Codepolitan" },
  {
    title: "Digital Skill Fair 7.0 - Web Development",
    issuer: "Dibimbing × Telkomsigma",
  },
];

export const trainings: Training[] = [
  {
    title: "Intensive English Language Training",
    provider: "Desa Inggris Bandung",
    period: "Oct – Nov 2026 · 1 month",
    description:
      "Focused on English communication, speaking practice, and daily conversational English.",
  },
];

export const certificationsProfileUrl =
  "https://www.linkedin.com/in/yadi-apriyadi/details/certifications/";
