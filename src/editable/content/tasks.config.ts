import type { TaskKey } from "@/lib/site-config";

export const slot4TaskSupport = {
  article: false,
  classified: false,
  sbm: false,
  profile: false,
  pdf: true,
  listing: true,
  image: false,
} satisfies Record<TaskKey, boolean>;

export const slot4TaskNotes = {
  article: "Editorial pages and article detail backlinks",
  classified: "Noticeboard pages and detail backlinks",
  sbm: "Collection pages and detail backlinks",
  profile: "People/profile pages",
  pdf: "Reference Library pages and detail backlinks",
  listing: "Local Directory pages and detail backlinks",
  image: "Visuals/gallery pages and detail backlinks",
} satisfies Record<TaskKey, string>;

/*
  Display-label overrides for user-facing task labels. Task keys stay `listing`
  and `pdf` under the hood — this only re-labels what users see.
*/
export const displayTaskLabels: Record<TaskKey, string> = {
  article: "Editorial",
  listing: "Local Directory",
  classified: "Noticeboard",
  image: "Visuals",
  sbm: "Collections",
  pdf: "Reference Library",
  profile: "People",
};

export function displayTaskLabel(key: TaskKey, fallback?: string): string {
  return displayTaskLabels[key] || fallback || String(key);
}

// Renamed labels for singular record references. e.g. "record", "reference".
export const displayTaskUnit: Record<TaskKey, { singular: string; plural: string }> = {
  article: { singular: "story", plural: "stories" },
  listing: { singular: "record", plural: "records" },
  classified: { singular: "notice", plural: "notices" },
  image: { singular: "visual", plural: "visuals" },
  sbm: { singular: "link", plural: "collections" },
  pdf: { singular: "reference", plural: "references" },
  profile: { singular: "profile", plural: "profiles" },
};
