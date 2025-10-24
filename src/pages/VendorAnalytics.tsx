import { Header } from "@/components/Header";
import { ChartCard } from "@/components/ChartCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, TrendingUp, TrendingDown, IndianRupee, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { allVendors } from "@/utils/dummyData";

const VendorAnalytics = () => {
  const navigate = useNavigate();
  const [selectedVendorId, setSelectedVendorId] = useState(allVendors[0].id);

  const selectedVendor = allVendors.find((v) => v.id === selectedVendorId) || allVendors[0];

  const weeklyData = selectedVendor.weeklyRevenue.map((revenue, index) => ({
    week: `Week ${index + 1}`,
    revenue,
  }));

  const currentWeekRevenue = selectedVendor.weeklyRevenue[selectedVendor.weeklyRevenue.length - 1];
  const lastWeekRevenue = selectedVendor.weeklyRevenue[selectedVendor.weeklyRevenue.length - 2];
  const percentageChange = ((currentWeekRevenue - lastWeekRevenue) / lastWeekRevenue) * 100;
  const isPositive = percentageChange > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Vendor Performance Analytics"
        subtitle="Detailed insights and revenue analysis"
      />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Back Button and Vendor Selection */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="w-full md:w-64">
            <Select value={selectedVendorId} onValueChange={setSelectedVendorId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a vendor" />
              </SelectTrigger>
              <SelectContent>
                {allVendors.map((vendor) => (
                  <SelectItem key={vendor.id} value={vendor.id}>
                    {vendor.stallName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Vendor Info Card */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">{selectedVendor.stallName}</h2>
              <p className="text-muted-foreground mt-1">{selectedVendor.vendorName}</p>
              <p className="text-sm text-muted-foreground">{selectedVendor.email}</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-lg">
              <span className="text-sm font-medium text-accent">Status:</span>
              <span className="text-sm font-bold text-accent uppercase">
                {selectedVendor.status}
              </span>
            </div>
          </div>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Sales</p>
                <h3 className="text-2xl font-bold mt-2">
                  ₹{(selectedVendor.totalSales / 1000).toFixed(0)}K
                </h3>
                <p className="text-xs text-muted-foreground mt-1">Lifetime revenue</p>
              </div>
              <div className="p-3 rounded-xl bg-accent/10">
                <IndianRupee className="h-6 w-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Week</p>
                <h3 className="text-2xl font-bold mt-2">
                  ₹{currentWeekRevenue.toLocaleString()}
                </h3>
                <p className={`text-xs mt-1 flex items-center gap-1 ${isPositive ? 'text-accent' : 'text-destructive'}`}>
                  {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {Math.abs(percentageChange).toFixed(1)}% vs last week
                </p>
              </div>
              <div className="p-3 rounded-xl bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                <h3 className="text-2xl font-bold mt-2">{selectedVendor.totalOrders}</h3>
                <p className="text-xs text-muted-foreground mt-1">All time</p>
              </div>
              <div className="p-3 rounded-xl bg-chart-3/10">
                <ShoppingCart className="h-6 w-6 text-chart-3" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Order Value</p>
                <h3 className="text-2xl font-bold mt-2">₹{selectedVendor.averageOrderValue}</h3>
                <p className="text-xs text-muted-foreground mt-1">Per transaction</p>
              </div>
              <div className="p-3 rounded-xl bg-chart-4/10">
                <IndianRupee className="h-6 w-6 text-chart-4" />
              </div>
            </div>
          </Card>
        </div>

        {/* Weekly Revenue Chart */}
        <ChartCard
          title="Weekly Sales Performance"
          subtitle="Revenue breakdown for the last 6 weeks"
        >
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="week"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                tick={{ fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]}
              />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Sales Breakdown */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6">Sales Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">This Week's Revenue</p>
              <p className="text-3xl font-bold text-accent">
                ₹{currentWeekRevenue.toLocaleString()}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Last Week's Revenue</p>
              <p className="text-3xl font-bold">₹{lastWeekRevenue.toLocaleString()}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Change</p>
              <p className={`text-3xl font-bold flex items-center gap-2 ${isPositive ? 'text-accent' : 'text-destructive'}`}>
                {isPositive ? <TrendingUp className="h-8 w-8" /> : <TrendingDown className="h-8 w-8" />}
                {isPositive ? '+' : ''}{percentageChange.toFixed(1)}%
              </p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default VendorAnalytics;
