// Dummy data for the admin dashboard

export const dashboardStats = {
  totalVendors: 48,
  approvedVendors: 42,
  pendingApprovals: 6,
  weeklySales: 324500,
  weeklyOrders: 1247,
  totalStudents: 3420,
};

export const weeklyRevenueData = [
  { week: "Week 1", sales: 245000 },
  { week: "Week 2", sales: 289000 },
  { week: "Week 3", sales: 312000 },
  { week: "Week 4", sales: 278000 },
  { week: "Week 5", sales: 298000 },
  { week: "Week 6", sales: 324500 },
];

export const topVendors = [
  {
    id: "1",
    rank: 1,
    vendorName: "Rajesh Kumar",
    stallName: "Chai Point Express",
    weeklyRevenue: 45200,
    orders: 342,
    change: 12.5,
  },
  {
    id: "2",
    rank: 2,
    vendorName: "Priya Sharma",
    stallName: "Fresh Bites Café",
    weeklyRevenue: 38900,
    orders: 289,
    change: 8.3,
  },
  {
    id: "3",
    rank: 3,
    vendorName: "Amit Patel",
    stallName: "Book Heaven",
    weeklyRevenue: 34500,
    orders: 156,
    change: -2.1,
  },
  {
    id: "4",
    rank: 4,
    vendorName: "Sneha Reddy",
    stallName: "Snack Attack",
    weeklyRevenue: 32100,
    orders: 267,
    change: 15.7,
  },
  {
    id: "5",
    rank: 5,
    vendorName: "Vikram Singh",
    stallName: "Tech Accessories Hub",
    weeklyRevenue: 28700,
    orders: 198,
    change: 5.2,
  },
];

export const pendingVendors = [
  {
    id: "p1",
    vendorName: "Arjun Mehta",
    email: "arjun.mehta@email.com",
    stallName: "Juice Junction",
  },
  {
    id: "p2",
    vendorName: "Kavita Desai",
    email: "kavita.d@email.com",
    stallName: "Handmade Crafts Corner",
  },
  {
    id: "p3",
    vendorName: "Rahul Verma",
    email: "rahul.verma@email.com",
    stallName: "Sports Gear Store",
  },
];

export const recentTransactions = [
  {
    id: "INV-1234",
    vendor: "Chai Point Express",
    amount: 450,
    date: "2024-01-20",
  },
  {
    id: "INV-1235",
    vendor: "Fresh Bites Café",
    amount: 890,
    date: "2024-01-20",
  },
  {
    id: "INV-1236",
    vendor: "Book Heaven",
    amount: 1250,
    date: "2024-01-20",
  },
  {
    id: "INV-1237",
    vendor: "Snack Attack",
    amount: 320,
    date: "2024-01-20",
  },
  {
    id: "INV-1238",
    vendor: "Tech Accessories Hub",
    amount: 2100,
    date: "2024-01-19",
  },
];

export const allVendors = [
  {
    id: "1",
    vendorName: "Rajesh Kumar",
    stallName: "Chai Point Express",
    email: "rajesh.k@email.com",
    totalSales: 452000,
    weeklyRevenue: [32000, 38000, 42000, 39000, 41000, 45200],
    totalOrders: 2456,
    averageOrderValue: 184,
    status: "approved",
  },
  {
    id: "2",
    vendorName: "Priya Sharma",
    stallName: "Fresh Bites Café",
    email: "priya.s@email.com",
    totalSales: 389000,
    weeklyRevenue: [28000, 31000, 35000, 33000, 36000, 38900],
    totalOrders: 2089,
    averageOrderValue: 186,
    status: "approved",
  },
  {
    id: "3",
    vendorName: "Amit Patel",
    stallName: "Book Heaven",
    email: "amit.p@email.com",
    totalSales: 345000,
    weeklyRevenue: [30000, 33000, 35000, 32000, 31000, 34500],
    totalOrders: 1234,
    averageOrderValue: 280,
    status: "approved",
  },
];
