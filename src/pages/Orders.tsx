import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, Truck, CheckCircle, Clock } from "lucide-react";
import orders from "@/data/orders.json";

export default function Orders() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered": return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "shipped": return <Truck className="h-5 w-5 text-blue-600" />;
      case "processing": return <Clock className="h-5 w-5 text-yellow-600" />;
      default: return <Package className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      case "shipped": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
      case "processing": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-display font-bold mb-8">My Orders</h1>

      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="glass rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                {getStatusIcon(order.status)}
                <div>
                  <h3 className="font-semibold">Order #{order.id}</h3>
                  <p className="text-sm text-muted-foreground">Placed on {order.date}</p>
                </div>
              </div>
              <div className="text-right">
                <Badge className={getStatusColor(order.status)}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Badge>
                <p className="text-2xl font-bold mt-2">${order.total.toFixed(2)}</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-bold">${item.price.toFixed(2)}</p>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {order.timeline.map((step, i) => (
                <div key={i} className="relative">
                  <div className={`flex flex-col items-center ${step.completed ? "text-accent" : "text-muted-foreground"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                      step.completed ? "bg-accent text-accent-foreground" : "bg-muted"
                    }`}>
                      {step.completed ? <CheckCircle className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                    </div>
                    <p className="text-xs font-medium capitalize text-center">{step.status}</p>
                    <p className="text-xs text-muted-foreground">{step.date}</p>
                  </div>
                  {i < order.timeline.length - 1 && (
                    <div className={`absolute top-4 left-1/2 w-full h-0.5 ${
                      step.completed ? "bg-accent" : "bg-muted"
                    }`} style={{ transform: "translateX(50%)" }} />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <p className="text-sm text-muted-foreground">Tracking Number</p>
                <p className="font-medium">{order.tracking}</p>
              </div>
              <Button variant="outline" asChild>
                <Link to={`/order/${order.id}`}>View Details</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="text-center py-16">
          <Package className="h-24 w-24 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
          <p className="text-muted-foreground mb-6">Start shopping to see your orders here</p>
          <Button asChild size="lg">
            <Link to="/products">Start Shopping</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
