import { Header } from "@/components/Header";
import { ChartCard } from "@/components/ChartCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy, Download, TrendingUp, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { weeklyRevenueData, topVendors, dashboardStats } from "@/utils/dummyData";
import { toast } from "@/hooks/use-toast";

const WeeklyReports = () => {
  const navigate = useNavigate();

  const handleDownloadReport = () => {
    toast({
      title: "Downloading Report",
      description: "Your weekly report is being generated...",
    });
    // TODO: Implement actual report download
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  const topPerformer = topVendors[0];

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Weekly Performance Report"
        subtitle="Comprehensive weekly bazaar analysis"
      />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Back Button */}
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <Button onClick={handleDownloadReport}>
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
        </div>

        {/* Top Performer Highlight */}
        <Card className="p-8 bg-gradient-to-br from-accent/10 via-primary/5 to-background border-2 border-accent/20">
          <div className="flex items-center gap-4 mb-4">
            <Trophy className="h-8 w-8 text-chart-4" />
            <div>
              <h2 className="text-2xl font-bold">Top Performer of the Week</h2>
              <p className="text-muted-foreground">Outstanding performance recognition</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Stall Name</p>
              <p className="text-xl font-bold mt-1">{topPerformer.stallName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Vendor</p>
              <p className="text-xl font-bold mt-1">{topPerformer.vendorName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Weekly Revenue</p>
              <p className="text-xl font-bold text-accent mt-1">
                ₹{topPerformer.weeklyRevenue.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
              <p className="text-xl font-bold mt-1">{topPerformer.orders}</p>
            </div>
          </div>
        </Card>

        {/* Weekly Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Total Weekly Sales</h3>
            <div className="space-y-4">
              <div>
                <p className="text-4xl font-bold text-accent">
                  ₹{(dashboardStats.weeklySales / 1000).toFixed(1)}K
                </p>
                <p className="text-sm text-muted-foreground mt-1">Current week revenue</p>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <TrendingUp className="h-5 w-5" />
                <span className="text-lg font-semibold">+12.5%</span>
                <span className="text-sm text-muted-foreground">from last week</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Total Orders</h3>
            <div className="space-y-4">
              <div>
                <p className="text-4xl font-bold text-primary">
                  {dashboardStats.weeklyOrders}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Orders completed this week</p>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <TrendingUp className="h-5 w-5" />
                <span className="text-lg font-semibold">+8.3%</span>
                <span className="text-sm text-muted-foreground">from last week</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Sales Trend Chart */}
        <ChartCard
          title="Sales Trend Over Past Weeks"
          subtitle="6-week revenue comparison"
        >
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={weeklyRevenueData}>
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
                formatter={(value: number) => [`₹${value.toLocaleString()}`, "Sales"]}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--primary))", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Best Performing Stalls Table */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6">Best Performing Stalls This Week</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-sm">Rank</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Vendor</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Stall</th>
                  <th className="text-right py-3 px-4 font-semibold text-sm">Weekly Revenue</th>
                  <th className="text-right py-3 px-4 font-semibold text-sm">Orders</th>
                  <th className="text-right py-3 px-4 font-semibold text-sm">Change</th>
                </tr>
              </thead>
              <tbody>
                {topVendors.map((vendor) => (
                  <tr
                    key={vendor.id}
                    className="border-b border-border hover:bg-secondary/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <span className="text-2xl">{getRankIcon(vendor.rank)}</span>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-medium">{vendor.vendorName}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-medium">{vendor.stallName}</p>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <p className="font-bold text-accent">
                        ₹{vendor.weeklyRevenue.toLocaleString()}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <p className="font-medium">{vendor.orders}</p>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div
                        className={`flex items-center justify-end gap-1 ${
                          vendor.change > 0 ? "text-accent" : "text-destructive"
                        }`}
                      >
                        {vendor.change > 0 ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingDown className="h-4 w-4" />
                        )}
                        <span className="font-semibold">
                          {vendor.change > 0 ? "+" : ""}
                          {vendor.change}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default WeeklyReports;
