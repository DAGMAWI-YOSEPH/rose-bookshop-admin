"use client";

import { useEffect, useState } from "react";
import {
  Package,
  ShoppingCart,
  DollarSign,
  Clock,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { useAdminStore, Order } from "@/store/admin";

export default function Dashboard() {
  const { orders } = useAdminStore();
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0,
    recentOrders: [] as Order[],
  });

  useEffect(() => {
    const pending = orders.filter((o) => o.status === "pending");
    const revenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0);

    setStats({
      totalOrders: orders.length,
      pendingOrders: pending.length,
      totalRevenue: revenue,
      recentOrders: orders.slice(-5).reverse(),
    });
  }, [orders]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to Rose Bookshop Admin
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={ShoppingCart}
          label="Total Orders"
          value={stats.totalOrders.toString()}
          color="bg-blue-500"
        />
        <StatCard
          icon={Clock}
          label="Pending"
          value={stats.pendingOrders.toString()}
          color="bg-warning"
        />
        <StatCard
          icon={DollarSign}
          label="Revenue"
          value={`Br ${stats.totalRevenue.toLocaleString()}`}
          color="bg-success"
        />
        <StatCard
          icon={Package}
          label="Products"
          value="54"
          color="bg-rose"
        />
      </div>

      <div className="bg-card rounded-2xl border border-border p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">
          Recent Orders
        </h2>
        {stats.recentOrders.length === 0 ? (
          <div className="text-center py-8">
            <AlertCircle
              size={32}
              className="text-muted-foreground mx-auto mb-2"
            />
            <p className="text-muted-foreground">No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                    Order ID
                  </th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                    Customer
                  </th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                    Total
                  </th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-border last:border-0"
                  >
                    <td className="py-3 px-4 font-mono text-foreground">
                      {order.id}
                    </td>
                    <td className="py-3 px-4 text-foreground">
                      {order.customer.name}
                    </td>
                    <td className="py-3 px-4 text-foreground font-medium">
                      Br {order.total.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {new Date(order.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="bg-card rounded-2xl border border-border p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 ${color} rounded-xl`}>
          <Icon size={18} className="text-white" />
        </div>
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    shipped: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
    delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        colors[status] || colors.pending
      }`}
    >
      {status}
    </span>
  );
}
