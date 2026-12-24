import type { ComponentType } from "react";

export type NoteMeta = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  pubDate: Date;
  updatedDate?: Date;
  heroImage?: string;
};

type NoteModule = {
  default: ComponentType<any>;
  frontmatter?: Record<string, unknown>;
};

const noteModules = import.meta.glob<NoteModule>(
  "../content/notes/*.{md,mdx}",
  { eager: true },
);

function slugFromPath(path: string): string {
  const file = path.split("/").pop() ?? path;
  return file.replace(/\.(md|mdx)$/, "");
}

function pathForSlug(slug: string): string | undefined {
  return Object.keys(noteModules).find((p) => slugFromPath(p) === slug);
}

function parseDate(value: unknown): Date | undefined {
  if (value instanceof Date && !Number.isNaN(value.valueOf())) return value;
  if (typeof value !== "string" && typeof value !== "number") return undefined;
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? undefined : date;
}

export function getAllNotes(): NoteMeta[] {
  const notes: NoteMeta[] = [];
  for (const [path, mod] of Object.entries(noteModules)) {
    const slug = slugFromPath(path);
    const data = mod.frontmatter ?? {};
    const pubDate = parseDate(data.pubDate);
    // Do not turn missing metadata into the misleading Unix epoch (1970).
    if (!pubDate) continue;
    notes.push({
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      pubDate,
      updatedDate: data.updatedDate
        ? new Date(String(data.updatedDate))
        : undefined,
      heroImage: data.heroImage ? String(data.heroImage) : undefined,
    });
  }
  return notes.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

export function getNoteMeta(slug: string): NoteMeta | undefined {
  return getAllNotes().find((n) => n.slug === slug);
}

export function getNoteSlugs(): string[] {
  return getAllNotes().map((n) => n.slug);
}

export function getNoteComponent(slug: string): ComponentType<any> | undefined {
  const path = pathForSlug(slug);
  return path ? noteModules[path]?.default : undefined;
}
