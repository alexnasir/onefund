/**
 * Generate a unique order number: ORD-YYYYMMDD-XXXXX
 */
function generateOrderNumber() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `ORD-${date}-${rand}`;
}

module.exports = { generateOrderNumber };
