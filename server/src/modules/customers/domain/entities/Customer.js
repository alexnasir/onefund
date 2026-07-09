class Customer {
  constructor({ id, name, email, phone, address, avatarUrl, isActive, createdAt }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.address = address;
    this.avatarUrl = avatarUrl || null;
    this.isActive = isActive;
    this.createdAt = createdAt;
  }
}

module.exports = Customer;
