import 'package:flutter/material.dart';

class OrderModel {
  final String id;
  final String orderNumber;
  final String? customerName;
  final String status;
  final double subtotal;
  final double tax;
  final double total;
  final String? notes;
  final List<OrderItem> items;
  final DateTime createdAt;

  const OrderModel({
    required this.id,
    required this.orderNumber,
    this.customerName,
    required this.status,
    required this.subtotal,
    required this.tax,
    required this.total,
    this.notes,
    this.items = const [],
    required this.createdAt,
  });

  factory OrderModel.fromJson(Map<String, dynamic> json) => OrderModel(
    id: json['id'] as String,
    orderNumber: json['orderNumber'] as String,
    customerName: (json['customer'] as Map<String, dynamic>?)?['name'] as String?,
    status: json['status'] as String,
    subtotal: (json['subtotal'] as num).toDouble(),
    tax: (json['tax'] as num).toDouble(),
    total: (json['total'] as num).toDouble(),
    notes: json['notes'] as String?,
    items: (json['items'] as List<dynamic>? ?? [])
        .map((e) => OrderItem.fromJson(e as Map<String, dynamic>))
        .toList(),
    createdAt: DateTime.parse(json['createdAt'] as String),
  );

  Color get statusColor {
    switch (status) {
      case 'delivered':  return const Color(0xFF4CAF50);
      case 'processing': return const Color(0xFF2196F3);
      case 'cancelled':  return const Color(0xFFF44336);
      default:           return const Color(0xFFFF9800);
    }
  }
}

class OrderItem {
  final String id;
  final String productName;
  final double unitPrice;
  final int quantity;
  final double total;

  const OrderItem({
    required this.id,
    required this.productName,
    required this.unitPrice,
    required this.quantity,
    required this.total,
  });

  factory OrderItem.fromJson(Map<String, dynamic> json) => OrderItem(
    id: json['id'] as String,
    productName: json['product_name'] as String,
    unitPrice: (json['unit_price'] as num).toDouble(),
    quantity: json['quantity'] as int,
    total: (json['total'] as num).toDouble(),
  );
}
