import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DollarSign, Package, ShoppingCart, TrendingUp, Plus } from "lucide-react";

export default function SellerDashboard() {
  const stats = [
    { label: "Total Revenue", value: "$12,453", change: "+12.5%", icon: DollarSign, color: "text-green-600" },
    { label: "Total Products", value: "38", change: "+3", icon: Package, color: "text-blue-600" },
    { label: "Total Orders", value: "156", change: "+8", icon: ShoppingCart, color: "text-purple-600" },
    { label: "Growth Rate", value: "24%", change: "+5%", icon: TrendingUp, color: "text-orange-600" },
  ];

  const recentOrders = [
    { id: "ORD-001", customer: "John Doe", product: "Premium Leather Jacket", amount: "$599.99", status: "Shipped" },
    { id: "ORD-002", customer: "Jane Smith", product: "Designer Sunglasses", amount: "$249.99", status: "Processing" },
    { id: "ORD-003", customer: "Mike Johnson", product: "Cashmere Sweater", amount: "$379.99", status: "Delivered" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">Seller Dashboard</h1>
          <p className="text-muted-foreground">Manage your store and track performance</p>
        </div>
        <Button asChild className="gold-gradient">
          <Link to="/seller/products/new">
            <Plus className="h-5 w-5 mr-2" />
            Add Product
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-full bg-secondary flex items-center justify-center ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-green-600">{stat.change}</span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Button asChild variant="outline" size="lg" className="h-24 flex-col">
          <Link to="/seller/products">
            <Package className="h-8 w-8 mb-2" />
            Manage Products
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-24 flex-col">
          <Link to="/seller/orders">
            <ShoppingCart className="h-8 w-8 mb-2" />
            Manage Orders
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-24 flex-col">
          <Link to="/seller/reviews">
            <TrendingUp className="h-8 w-8 mb-2" />
            View Reviews
          </Link>
        </Button>
      </div>

      {/* Recent Orders */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
              <div className="flex-1">
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-muted-foreground">{order.customer} • {order.product}</p>
              </div>
              <div className="text-right mr-6">
                <p className="font-bold">{order.amount}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  order.status === "Delivered" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                  order.status === "Shipped" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                  "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                }`}>
                  {order.status}
                </span>
              </div>
              <Button variant="outline" size="sm">View</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
