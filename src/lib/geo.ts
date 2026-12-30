export const haversineKm = (a: [number, number], b: [number, number]) => {
  const R = 6371, rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b[0] - a[0]), dLon = rad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

// Rough bounding box of Nepal — used to sanity-check coordinates.
export const inNepal = (lat: number, lon: number) => lat >= 26.2 && lat <= 30.6 && lon >= 79.9 && lon <= 88.3;

export type FacilityResult = {
  id: string; name: string; type: string; address?: string; province?: string; district?: string; phone?: string; website?: string;
  services: string[]; lat: number; lon: number; verified: boolean; source: "database" | "openstreetmap"; distanceKm?: number; osmUrl?: string;
};
