export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  // Haversine formula mock
  return Math.sqrt(Math.pow(lat1 - lat2, 2) + Math.pow(lon1 - lon2, 2)) * 111;
};
