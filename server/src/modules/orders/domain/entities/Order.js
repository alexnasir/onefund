class Order {
  constructor({ id, orderNumber, customerId, customerName, createdBy, status, subtotal, tax, total, notes, items, createdAt, updatedAt }) {
    this.id = id;
    this.orderNumber = orderNumber;
    this.customerId = customerId;
    this.customerName = customerName;
    this.createdBy = createdBy;
    this.status = status;
    this.subtotal = subtotal;
    this.tax = tax;
    this.total = total;
    this.notes = notes;
    this.items = items || [];
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = Order;
