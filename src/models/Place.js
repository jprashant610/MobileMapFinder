// Place Model
export class Place {
  constructor(id, name, type, latitude, longitude, address, distance, rating, image) {
    this.id = id;
    this.name = name;
    this.type = type; // 'mall', 'gas_station', 'charging_station'
    this.latitude = latitude;
    this.longitude = longitude;
    this.address = address;
    this.distance = distance; // in kilometers
    this.rating = rating; // 0-5
    this.image = image;
  }

  static fromJSON(json) {
    return new Place(
      json.id,
      json.name,
      json.type,
      json.latitude,
      json.longitude,
      json.address,
      json.distance,
      json.rating,
      json.image
    );
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      latitude: this.latitude,
      longitude: this.longitude,
      address: this.address,
      distance: this.distance,
      rating: this.rating,
      image: this.image,
    };
  }

  // Get icon color based on place type
  getTypeColor() {
    switch (this.type) {
      case 'mall':
        return '#FF6B6B'; // Red
      case 'gas_station':
        return '#4ECDC4'; // Teal
      case 'charging_station':
        return '#45B7D1'; // Blue
      default:
        return '#95E1D3';
    }
  }

  // Get place type label
  getTypeLabel() {
    switch (this.type) {
      case 'mall':
        return '🏬 Mall';
      case 'gas_station':
        return '⛽ Gas Station';
      case 'charging_station':
        return '🔌 Charging Station';
      default:
        return 'Place';
    }
  }
}
