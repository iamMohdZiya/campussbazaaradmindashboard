import { Header } from "@/components/Header";
import { MetricCard } from "@/components/MetricCard";
import { ChartCard } from "@/components/ChartCard";
import { VendorApprovalCard } from "@/components/VendorApprovalCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Users,
  CheckCircle,
  Clock,
  IndianRupee,
  ShoppingCart,
  GraduationCap,
  TrendingUp,
  ArrowRight,
  Trophy,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  dashboardStats,
  weeklyRevenueData,
  topVendors,
  pendingVendors,
  recentTransactions,
} from "@/utils/dummyData";

const Dashboard = () => {
  const navigate = useNavigate();
  const [pendingApprovals, setPendingApprovals] = useState(pendingVendors);

  const handleApprove = (id: string) => {
    setPendingApprovals(pendingApprovals.filter((v) => v.id !== id));
  };

  const handleReject = (id: string) => {
    setPendingApprovals(pendingApprovals.filter((v) => v.id !== id));
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return rank;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Campus Bazaar Admin Dashboard"
        subtitle="Comprehensive Analytics & Vendor Management"
      />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <MetricCard
            title="Total Vendors"
            value={dashboardStats.totalVendors}
            icon={Users}
            iconColor="text-primary"
          />
          <MetricCard
            title="Approved Vendors"
            value={dashboardStats.approvedVendors}
            icon={CheckCircle}
            iconColor="text-accent"
          />
          <MetricCard
            title="Pending Approvals"
            value={dashboardStats.pendingApprovals}
            icon={Clock}
            iconColor="text-chart-4"
          />
          <MetricCard
            title="Total Weekly Sales"
            value={`₹${(dashboardStats.weeklySales / 1000).toFixed(1)}K`}
            icon={IndianRupee}
            trend={{ value: 12.5, isPositive: true }}
            iconColor="text-accent"
          />
          <MetricCard
            title="Weekly Orders"
            value={dashboardStats.weeklyOrders}
            icon={ShoppingCart}
            trend={{ value: 8.3, isPositive: true }}
            iconColor="text-primary"
          />
          <MetricCard
            title="Total Students"
            value={dashboardStats.totalStudents}
            icon={GraduationCap}
            iconColor="text-chart-3"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Revenue Chart */}
          <ChartCard
            title="Weekly Revenue Overview"
            subtitle="Sales trend for the last 6 weeks"
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis
                  dataKey="week"
                  className="text-xs"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  className="text-xs"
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
                  dot={{ fill: "hsl(var(--primary))", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Top Performers */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-chart-4" />
                  Top Stalls of the Week
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Best performing vendors
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {topVendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex items-center justify-between p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{getRankIcon(vendor.rank)}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{vendor.stallName}</h4>
                      <p className="text-xs text-muted-foreground">{vendor.vendorName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-accent">₹{vendor.weeklyRevenue.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{vendor.orders} orders</p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4"
              onClick={() => navigate("/weekly-reports")}
            >
              View Full Report
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Card>
        </div>

        {/* Pending Approvals and Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Approvals */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold">Pending Vendor Approvals</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {pendingApprovals.length} vendors waiting for approval
                </p>
              </div>
            </div>
            {pendingApprovals.length > 0 ? (
              <div className="space-y-3">
                {pendingApprovals.map((vendor) => (
                  <VendorApprovalCard
                    key={vendor.id}
                    {...vendor}
                    onApprove={handleApprove}
                    onReject={handleReject}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <CheckCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No pending approvals</p>
              </div>
            )}
          </Card>

          {/* Recent Transactions */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold">Recent Transactions</h3>
                <p className="text-sm text-muted-foreground mt-1">Latest bazaar sales</p>
              </div>
            </div>
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 bg-secondary rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{transaction.vendor}</p>
                    <p className="text-xs text-muted-foreground">{transaction.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-accent">₹{transaction.amount}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="justify-between"
              onClick={() => navigate("/vendor-analytics")}
            >
              <span className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                View Vendor Analytics
              </span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="justify-between"
              onClick={() => navigate("/weekly-reports")}
            >
              <span className="flex items-center gap-2">
                <Trophy className="h-4 w-4" />
                Weekly Performance Report
              </span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
