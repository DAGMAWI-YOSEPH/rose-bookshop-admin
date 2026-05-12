"use client";

import { useState } from "react";
import {
  Search,
  Eye,
  X,
  ChevronDown,
  Package,
  Phone,
  MapPin,
  User,
  Calendar,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import { useAdminStore, Order } from "@/store/admin";

const statusOptions: Order["status"][] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

const statusColors: Record<string, string> = {
  pending:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  confirmed:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  shipped:
    "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  delivered:
    "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

export default function OrdersPage() {
  const { orders, updateOrder } = useAdminStore();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.phone.includes(search);
    const matchesStatus =
      filterStatus === "all" || o.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground">
          Manage and track customer orders
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search by name, phone, or order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-card rounded-xl border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-rose"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-3 bg-card rounded-xl border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-rose"
        >
          <option value="all">All Status</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <AlertCircle
            size={40}
            className="text-muted-foreground mx-auto mb-3"
          />
          <p className="text-foreground font-medium mb-1">No orders found</p>
          <p className="text-sm text-muted-foreground">
            {orders.length === 0
              ? "Orders from the storefront will appear here."
              : "Try adjusting your search or filter."}
          </p>
        </div>
      ) : (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                    Order ID
                  </th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                    Customer
                  </th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                    Items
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
                  <th className="text-right py-3 px-4 text-muted-foreground font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-xs text-foreground">
                      {order.id}
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-foreground font-medium">
                        {order.customer.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.customer.phone}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {order.items.length} item
                      {order.items.length > 1 ? "s" : ""}
                    </td>
                    <td className="py-3 px-4 text-foreground font-medium">
                      Br {order.total.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrder(
                            order.id,
                            e.target.value as Order["status"]
                          )
                        }
                        className={`px-2 py-1 rounded-full text-xs font-medium border-0 focus:outline-none cursor-pointer ${
                          statusColors[order.status]
                        }`}
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground text-xs">
                      {new Date(order.date).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 bg-muted hover:bg-rose/10 rounded-lg transition-colors"
                      >
                        <Eye size={14} className="text-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedOrder(null)}
          />
          <div className="relative bg-card rounded-2xl border border-border shadow-2xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-bold text-foreground">
                Order Details
              </h2>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-muted rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <p className="text-xs text-muted-foreground font-mono mb-1">
                  {selectedOrder.id}
                </p>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    statusColors[selectedOrder.status]
                  }`}
                >
                  {selectedOrder.status}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-medium text-foreground flex items-center gap-2">
                  <User size={14} className="text-rose" /> Customer
                </h3>
                <p className="text-sm text-foreground">
                  {selectedOrder.customer.name}
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Phone size={12} /> {selectedOrder.customer.phone}
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin size={12} /> {selectedOrder.customer.address}
                </p>
                {selectedOrder.customer.notes && (
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MessageSquare size={12} /> {selectedOrder.customer.notes}
                  </p>
                )}
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar size={12} />{" "}
                  {new Date(selectedOrder.date).toLocaleString()}
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground flex items-center gap-2 mb-3">
                  <Package size={14} className="text-rose" /> Items
                </h3>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between p-3 bg-muted rounded-lg text-sm"
                    >
                      <div>
                        <p className="text-foreground">{item.title}</p>
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="text-foreground font-medium">
                        Br {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 pt-3 border-t border-border">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="font-bold text-foreground text-lg">
                    Br {selectedOrder.total.toLocaleString()}
                  </span>
                </div>
              </div>

              {selectedOrder.paymentScreenshot && (
                <div>
                  <h3 className="font-medium text-foreground mb-3">
                    Payment Screenshot
                  </h3>
                  <img
                    src={selectedOrder.paymentScreenshot}
                    alt="Payment proof"
                    className="rounded-xl border border-border max-w-full"
                  />
                </div>
              )}

              <div>
                <h3 className="font-medium text-foreground mb-2">
                  Update Status
                </h3>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        updateOrder(selectedOrder.id, s);
                        setSelectedOrder({ ...selectedOrder, status: s });
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        selectedOrder.status === s
                          ? statusColors[s]
                          : "bg-muted text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
