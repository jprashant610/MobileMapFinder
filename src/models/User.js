// User Model
export class User {
  constructor(id, name, email, phoneNumber, authMethod, googleToken, sessionToken) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phoneNumber = phoneNumber;
    this.authMethod = authMethod; // 'google' or 'phone'
    this.googleToken = googleToken;
    this.sessionToken = sessionToken;
    this.createdAt = new Date();
  }

  isAuthenticated() {
    return !!(this.sessionToken);
  }

  static fromJSON(json) {
    return new User(
      json.id,
      json.name,
      json.email,
      json.phoneNumber,
      json.authMethod,
      json.googleToken,
      json.sessionToken
    );
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phoneNumber: this.phoneNumber,
      authMethod: this.authMethod,
      googleToken: this.googleToken,
      sessionToken: this.sessionToken,
      createdAt: this.createdAt,
    };
  }
}
