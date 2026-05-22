"use client";

import { ProjectData, emptyProjectData } from "./types";

const STORAGE_KEY = "hypersaas-project-data";

export function loadProjectData(): ProjectData {
  if (typeof window === "undefined") return { ...emptyProjectData };
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...emptyProjectData, ...JSON.parse(stored) };
    }
  } catch {}
  return { ...emptyProjectData };
}

export function saveProjectData(data: Partial<ProjectData>): ProjectData {
  if (typeof window === "undefined") return { ...emptyProjectData, ...data };
  const current = loadProjectData();
  const updated = { ...current, ...data };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function clearProjectData(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function exportProjectData(data: ProjectData): string {
  return JSON.stringify(data, null, 2);
}