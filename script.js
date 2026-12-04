// Assignment 2: Price & Discount Calculator
// JavaScript Fundamentals - Week 5, Session 15
// This assignment uses pure JavaScript: no DOM manipulation and no arrays.

// 1. Product details
const productName = "Wireless Headphones";
const basePrice = 3999;
const discountPercent = 25;
const taxRate = 18;
const stockStatus = "limited"; // Allowed: "in_stock", "limited", "out_of_stock"

// 2. Calculate the price after discount
function calculateDiscountedPrice(price, discount) {
  return price - (price * discount / 100);
}

// 3. Calculate tax on the given price
function calculateTax(price, taxRate) {
  return price * taxRate / 100;
}

// 4. Calculate the final price (tax is calculated on the discounted price)
function calculateFinalPrice(price, discount, taxRate) {
  const discountedPrice = calculateDiscountedPrice(price, discount);
  const taxAmount = calculateTax(discountedPrice, taxRate);
  return discountedPrice + taxAmount;
}

// 5. Check whether the order qualifies for free shipping
function isFreeShipping(finalPrice) {
  if (finalPrice >= 500) {
    return "Free Shipping";
  } else {
    return "Shipping: Rs.49";
  }
}

// 6. Return a message based on the stock status
function getStockMessage(status) {
  if (status === "in_stock") {
    return "In Stock";
  } else if (status === "limited") {
    return "Limited Stock";
  } else if (status === "out_of_stock") {
    return "Out of Stock";
  } else {
    return "Invalid Stock Status";
  }
}

// 7. Call the functions using the product variables
const discountedPrice = calculateDiscountedPrice(basePrice, discountPercent);
const taxAmount = calculateTax(discountedPrice, taxRate);
const finalPrice = calculateFinalPrice(basePrice, discountPercent, taxRate);
const shippingMessage = isFreeShipping(finalPrice);
const stockMessage = getStockMessage(stockStatus);

// 8. Print the complete price summary to the browser console
console.log("========== SHOPNEST PRICE SUMMARY ==========");
console.log("Product Name: " + productName);
console.log("Base Price: Rs." + basePrice.toFixed(2));
console.log("Discount: " + discountPercent + "%");
console.log("Discounted Price: Rs." + discountedPrice.toFixed(2));
console.log("Tax Rate: " + taxRate + "%");
console.log("Tax Amount: Rs." + taxAmount.toFixed(2));
console.log("Final Price: Rs." + finalPrice.toFixed(2));
console.log("Shipping: " + shippingMessage);
console.log("Stock Status: " + stockMessage);
console.log("=============================================");
