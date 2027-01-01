export type Icon = { id: string; name: string; game: string; about: string; color: string; label: { x: number; y: number; width: number; color: string }; svg: string };
export type Rule = { icon: string; category?: string[]; subtype?: string[]; name?: string; notName?: string };
export type IconSet = { viewBox: string; icons: Icon[]; mtgjson: Rule[] };
export function drawIcon(set: IconSet, id: string, code?: string): string;
export function drawInside(set: IconSet, id: string, code?: string): string;
export function iconForMtgjson(set: IconSet, product: { category: string; subtype?: string; name?: string }): string;
