/**
 * Destric V3 Geo Utilities
 * Standard geohash implementation for area boundaries.
 */

const BASE32 = '0123456789bcdefghjkmnpqrstuvwxyz';
const BITS = [16, 8, 4, 2, 1];

export function encodeGeohash(latitude: number, longitude: number, precision: number = 7): string {
  let isEven = true;
  let lat = [-90.0, 90.0];
  let lon = [-180.0, 180.0];
  let bit = 0;
  let ch = 0;
  let geohash = '';

  while (geohash.length < precision) {
    if (isEven) {
      const mid = (lon[0] + lon[1]) / 2;
      if (longitude > mid) {
        ch |= BITS[bit];
        lon[0] = mid;
      } else {
        lon[1] = mid;
      }
    } else {
      const mid = (lat[0] + lat[1]) / 2;
      if (latitude > mid) {
        ch |= BITS[bit];
        lat[0] = mid;
      } else {
        lat[1] = mid;
      }
    }
    isEven = !isEven;
    if (bit < 4) {
      bit++;
    } else {
      geohash += BASE32[ch];
      bit = 0;
      ch = 0;
    }
  }
  return geohash;
}

export function getNearbyAreas(geohash: string): string[] {
  // Simple implementation to return the current hash and its parent area (neighboring areas generalization)
  // For production local-first routing, you would compute the actual 8 neighbors.
  return [
    geohash,
    geohash.slice(0, -1) // Parent area fallback
  ];
}
