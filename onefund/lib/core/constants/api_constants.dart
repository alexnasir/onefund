class ApiConstants {
  ApiConstants._();

  // Change to your production URL when deploying
  static const String baseUrl = 'http://localhost:3000/api/v1';

  // Auth
  static const String login          = '/auth/login';
  static const String register       = '/auth/register';
  static const String logout         = '/auth/logout';
  static const String refreshToken   = '/auth/refresh-token';
  static const String me             = '/auth/me';
  static const String forgotPassword = '/auth/forgot-password';
  static const String resetPassword  = '/auth/reset-password';
  static const String changePassword = '/auth/change-password';

  // Dashboard
  static const String dashboard = '/dashboard';

  // Orders
  static const String orders = '/orders';
  static String orderById(String id) => '/orders/$id';

  // Customers
  static const String customers = '/customers';
  static String customerById(String id) => '/customers/$id';

  // Reports
  static const String reportsDashboard        = '/reports/dashboard';
  static const String reportsMonthlyRevenue   = '/reports/monthly-revenue';
  static const String reportsOrdersAnalytics  = '/reports/orders-analytics';
  static const String reportsCustomerAnalytics = '/reports/customer-analytics';
  static String reportsExport(String format)  => '/reports/export/$format';

  // Settings
  static const String settingsProfile       = '/settings/profile';
  static const String settingsNotifications = '/settings/notifications';
  static const String settingsTheme         = '/settings/theme';
  static const String settingsPassword      = '/settings/change-password';
  static const String settingsAccount       = '/settings/account';
}
