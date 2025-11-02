const rawApiData = [
  {
    id: 1,
    productName: "Wireless Mouse",
    category: "Electronics",
    price: 25.99,
    rating: 4.3,
    stock: 120,
  },
  {
    id: 2,
    productName: "Bluetooth Headphones",
    category: "Electronics",
    price: 59.99,
    rating: 4.6,
    stock: 80,
  },
  {
    id: 3,
    productName: "Gaming Keyboard",
    category: "Electronics",
    price: 45.5,
    rating: 4.4,
    stock: 60,
  },
  {
    id: 4,
    productName: "Smart Watch",
    category: "Wearables",
    price: 99.0,
    rating: 4.2,
    stock: 35,
  },
  {
    id: 5,
    productName: "LED Monitor 24-inch",
    category: "Electronics",
    price: 129.99,
    rating: 4.5,
    stock: 42,
  },
  {
    id: 6,
    productName: "Office Chair",
    category: "Furniture",
    price: 199.0,
    rating: 4.1,
    stock: 25,
  },
  {
    id: 7,
    productName: "Laptop Stand",
    category: "Accessories",
    price: 29.99,
    rating: 4.0,
    stock: 75,
  },
  {
    id: 8,
    productName: "Mechanical Pencil Set",
    category: "Stationery",
    price: 9.99,
    rating: 4.7,
    stock: 210,
  },
  {
    id: 9,
    productName: "Water Bottle",
    category: "Home & Kitchen",
    price: 14.5,
    rating: 4.3,
    stock: 300,
  },
  {
    id: 10,
    productName: "Running Shoes",
    category: "Sportswear",
    price: 69.99,
    rating: 4.5,
    stock: 95,
  },
  {
    id: 11,
    productName: "Backpack",
    category: "Accessories",
    price: 49.99,
    rating: 4.4,
    stock: 130,
  },
  {
    id: 12,
    productName: "Coffee Maker",
    category: "Home Appliances",
    price: 89.99,
    rating: 4.2,
    stock: 55,
  },
  {
    id: 13,
    productName: "Desk Lamp",
    category: "Home Decor",
    price: 34.99,
    rating: 4.6,
    stock: 70,
  },
  {
    id: 14,
    productName: "Portable Charger",
    category: "Electronics",
    price: 39.99,
    rating: 4.3,
    stock: 150,
  },
  {
    id: 15,
    productName: "Yoga Mat",
    category: "Fitness",
    price: 24.99,
    rating: 4.7,
    stock: 110,
  },
  {
    id: 16,
    productName: "Wireless Speaker",
    category: "Electronics",
    price: 79.99,
    rating: 4.4,
    stock: 65,
  },
  {
    id: 17,
    productName: "Sunglasses",
    category: "Fashion",
    price: 19.99,
    rating: 4.1,
    stock: 90,
  },
  {
    id: 18,
    productName: "Smartphone Tripod",
    category: "Accessories",
    price: 22.99,
    rating: 4.5,
    stock: 85,
  },
  {
    id: 19,
    productName: "Microwave Oven",
    category: "Home Appliances",
    price: 149.99,
    rating: 4.3,
    stock: 30,
  },
  {
    id: 20,
    productName: "Electric Toothbrush",
    category: "Personal Care",
    price: 49.5,
    rating: 4.6,
    stock: 77,
  },
];

// filter =>Electronics
// sort by => Ratting
//  SLice => top 3
//  Map => transform object shape

const topElectronicProduct = rawApiData
  .filter((iteam) => iteam.category == "Electronics")
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3)
  .map((iteam)=>
{
    return {name: iteam.productName}
} 
);
console.log("electronics product are :", topElectronicProduct);
