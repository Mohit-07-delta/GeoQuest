export function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLng = (lng2 - lng1) * (Math.PI / 180);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/*
// --- Sanity-check test cases ---
// 1. Same point = 0 km
const distZero = calculateDistance(48.8584, 2.2945, 48.8584, 2.2945);
console.assert(distZero === 0, `Expected 0, got ${distZero}`);

// 2. Known pair: New York City (40.7128, -74.0060) to Los Angeles (34.0522, -118.2437)
// Distance should be approximately 3,935 km
const distNycLa = calculateDistance(40.7128, -74.0060, 34.0522, -118.2437);
console.assert(Math.abs(distNycLa - 3935) < 15, `Expected ~3935, got ${distNycLa}`);

// 3. Known pair: London (51.5074, -0.1278) to Paris (48.8566, 2.3522)
// Distance should be approximately 344 km
const distLondonParis = calculateDistance(51.5074, -0.1278, 48.8566, 2.3522);
console.assert(Math.abs(distLondonParis - 344) < 5, `Expected ~344, got ${distLondonParis}`);
*/
