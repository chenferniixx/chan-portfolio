import type { System } from "@/types/system";

/**
 * Enterprise & internal products I built the frontend for.
 * Most sit behind company logins, so there are no public links.
 */
export const SYSTEMS: System[] = [
  {
    id: 1,
    title: "Shareholder Meeting System",
    domain: "Corporate",
    summary: "Web platform for running shareholder meetings.",
  },
  {
    id: 2,
    title: "Hospital Booking & Appointments",
    domain: "Healthcare",
    summary: "Patients book hospital services and doctor appointments online.",
  },
  {
    id: 3,
    title: "e-Procurement Platform",
    domain: "Enterprise",
    summary: "Procurement workflows for organizations, from the browser.",
  },
  {
    id: 4,
    title: "Online Reading Platform",
    domain: "Publishing",
    summary: "Web platform for reading books online.",
    scope: "Public product",
  },
  {
    id: 5,
    title: "Hospital Staff Feedback System",
    domain: "Healthcare",
    summary: "Internal feedback and alerts for hospital staff.",
    scope: "Client + Admin",
  },
  {
    id: 6,
    title: "University Marketplace",
    domain: "Education",
    summary: "Platform for university members to showcase and sell their work.",
  },
  {
    id: 7,
    title: "Company Website & Internal System",
    domain: "Corporate",
    summary: "Public company website together with its internal system.",
  },
  {
    id: 8,
    title: "Internal Project-Tracking Tool",
    domain: "Productivity",
    summary: "Jira-style tooling used internally across the organization.",
  },
];
