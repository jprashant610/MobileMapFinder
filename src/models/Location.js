// Location Model
export class Location {
  constructor(latitude, longitude, accuracy, altitude, heading, speed, timestamp) {
    this.latitude = latitude;
    this.longitude = longitude;
    this.accuracy = accuracy;
    this.altitude = altitude;
    this.heading = heading;
    this.speed = speed;
    this.timestamp = timestamp;
  }

  static fromJSON(json) {
    return new Location(
      json.latitude,
      json.longitude,
      json.accuracy,
      json.altitude,
      json.heading,
      json.speed,
      json.timestamp
    );
  }

  toJSON() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      accuracy: this.accuracy,
      altitude: this.altitude,
      heading: this.heading,
      speed: this.speed,
      timestamp: this.timestamp,
    };
  }

  // Check if location is valid
  isValid() {
    return this.latitude && this.longitude;
  }

  // Calculate distance to another location in kilometers
  distanceTo(other) {
    const R = 6371; // Earth radius in kilometers
    const lat1 = (this.latitude * Math.PI) / 180;
    const lat2 = (other.latitude * Math.PI) / 180;
    const deltaLat = ((other.latitude - this.latitude) * Math.PI) / 180;
    const deltaLon = ((other.longitude - this.longitude) * Math.PI) / 180;

    const a =
      Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }
}
