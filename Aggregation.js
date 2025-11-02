const surveyResponses = [
  "A",
  "B",
  "C",
  "A",
  "D",
  "C",
  "B",
  "B",
  "A",
  "B",
  "C",
  "A",
  "D",
  "C",
  "B",
  "B",
  "A",
  "B",
  "C",
  "A",
  "D",
  "C",
  "B",
  "B",
];

const salesData = [
  {
    id: 1,
    productName: "Wireless Mouse",
    category: "Electronics",
    unitsSold: 120,
    unitPrice: 25.99,
    totalRevenue: 120 * 25.99,
  },
  {
    id: 2,
    productName: "Bluetooth Headphones",
    category: "Electronics",
    unitsSold: 80,
    unitPrice: 59.99,
    totalRevenue: 80 * 59.99,
  },
  {
    id: 3,
    productName: "Gaming Keyboard",
    category: "Electronics",
    unitsSold: 65,
    unitPrice: 45.5,
    totalRevenue: 65 * 45.5,
  },
  {
    id: 4,
    productName: "Smart Watch",
    category: "Wearables",
    unitsSold: 40,
    unitPrice: 99.0,
    totalRevenue: 40 * 99.0,
  },
  {
    id: 5,
    productName: "Office Chair",
    category: "Furniture",
    unitsSold: 25,
    unitPrice: 199.0,
    totalRevenue: 25 * 199.0,
  },
  {
    id: 6,
    productName: "Laptop Stand",
    category: "Accessories",
    unitsSold: 90,
    unitPrice: 29.99,
    totalRevenue: 90 * 29.99,
  },
  {
    id: 7,
    productName: "Water Bottle",
    category: "Home & Kitchen",
    unitsSold: 300,
    unitPrice: 14.5,
    totalRevenue: 300 * 14.5,
  },
  {
    id: 8,
    productName: "Desk Lamp",
    category: "Home Decor",
    unitsSold: 70,
    unitPrice: 34.99,
    totalRevenue: 70 * 34.99,
  },
  {
    id: 9,
    productName: "Yoga Mat",
    category: "Fitness",
    unitsSold: 110,
    unitPrice: 24.99,
    totalRevenue: 110 * 24.99,
  },
  {
    id: 10,
    productName: "Portable Charger",
    category: "Electronics",
    unitsSold: 150,
    unitPrice: 39.99,
    totalRevenue: 150 * 39.99,
  },
  {
    id: 11,
    productName: "Wireless Speaker",
    category: "Electronics",
    unitsSold: 60,
    unitPrice: 79.99,
    totalRevenue: 60 * 79.99,
  },
  {
    id: 12,
    productName: "Backpack",
    category: "Accessories",
    unitsSold: 130,
    unitPrice: 49.99,
    totalRevenue: 130 * 49.99,
  },
  {
    id: 13,
    productName: "Coffee Maker",
    category: "Home Appliances",
    unitsSold: 55,
    unitPrice: 89.99,
    totalRevenue: 55 * 89.99,
  },
  {
    id: 14,
    productName: "Microwave Oven",
    category: "Home Appliances",
    unitsSold: 30,
    unitPrice: 149.99,
    totalRevenue: 30 * 149.99,
  },
  {
    id: 15,
    productName: "Running Shoes",
    category: "Sportswear",
    unitsSold: 95,
    unitPrice: 69.99,
    totalRevenue: 95 * 69.99,
  },
  {
    id: 16,
    productName: "Smartphone Tripod",
    category: "Accessories",
    unitsSold: 85,
    unitPrice: 22.99,
    totalRevenue: 85 * 22.99,
  },
  {
    id: 17,
    productName: "Electric Toothbrush",
    category: "Personal Care",
    unitsSold: 77,
    unitPrice: 49.5,
    totalRevenue: 77 * 49.5,
  },
  {
    id: 18,
    productName: "Sunglasses",
    category: "Fashion",
    unitsSold: 90,
    unitPrice: 19.99,
    totalRevenue: 90 * 19.99,
  },
  {
    id: 19,
    productName: "Mechanical Pencil Set",
    category: "Stationery",
    unitsSold: 210,
    unitPrice: 9.99,
    totalRevenue: 210 * 9.99,
  },
  {
    id: 20,
    productName: "LED Monitor 24-inch",
    category: "Electronics",
    unitsSold: 42,
    unitPrice: 129.99,
    totalRevenue: 42 * 129.99,
  },
];

// Grouping  and aggregating Data

// const count = surveyResponses.reduce((table, response) => {
//   if (table[response]) {
//     table[response] = table[response] + 1;
//   } else {
//     table[response] = 1;
//   }

//   return table;
// }, {});

const count = surveyResponses.reduce((table, response) => {
  table[response] = table[response] ? table[response] + 1 : 1;

  return table;
}, {});

const salseCat = salesData.reduce((table, sale) => {
  const { category, unitPrice, unitsSold } = sale;

  if (!table[category]) {
    table[category] = {
      totalRevenue: 0,
      iteamCount: 0,
    };
  }
  table[category].totalRevenue += unitPrice * unitsSold;
  table[category].iteamCount += unitsSold;

  return table;
}, {});

console.log(salseCat);
