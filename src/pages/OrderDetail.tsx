import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Package, Truck, CheckCircle, Clock, MapPin, Phone, Mail, Copy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import orders from "@/data/orders.json";
import products from "@/data/products.json";

const trackingSteps = [
  { status: "pending", label: "Order Placed", icon: Clock },
  { status: "processing", label: "Processing", icon: Package },
  { status: "shipped", label: "Shipped", icon: Truck },
  { status: "delivered", label: "Delivered", icon: CheckCircle },
];

export default function OrderDetail() {
  const { id } = useParams();
  const order = orders.find(o => o.id === id);

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Order Not Found</h1>
          <Button asChild>
            <Link to="/orders">Back to Orders</Link>
          </Button>
        </div>
      </div>
    );
  }

  const currentStepIndex = trackingSteps.findIndex(s => s.status === order.status);

  const copyTrackingNumber = () => {
    navigator.clipboard.writeText(order.tracking || "");
    toast.success("Tracking number copied");
  };

  const getOrderedProducts = () => {
    return order.items.map(item => {
      const product = products.find(p => p.id === item.productId);
      return { ...item, product };
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/orders">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-display font-bold">Order {order.id}</h1>
              <Badge variant={order.status === "delivered" ? "default" : "secondary"}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              Placed on {new Date(order.date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tracking Timeline */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-6">Order Tracking</h2>
              
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
                <div
                  className="absolute left-6 top-0 w-0.5 bg-primary transition-all duration-500"
                  style={{ height: `${(currentStepIndex / (trackingSteps.length - 1)) * 100}%` }}
                />

                {/* Steps */}
                <div className="space-y-8">
                  {trackingSteps.map((step, index) => {
                    const isCompleted = index <= currentStepIndex;
                    const isCurrent = index === currentStepIndex;
                    const Icon = step.icon;
                    
                    return (
                      <div key={step.status} className="flex items-start gap-4 relative">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-300 ${
                            isCompleted
                              ? "bg-primary text-primary-foreground shadow-lg"
                              : "bg-muted text-muted-foreground"
                          } ${isCurrent ? "ring-4 ring-primary/20" : ""}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 pt-2">
                          <p className={`font-medium ${isCompleted ? "text-foreground" : "text-muted-foreground"}`}>
                            {step.label}
                          </p>
                          {isCurrent && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {order.status === "pending" && "Your order has been received and is being prepared."}
                              {order.status === "processing" && "Your order is being packed and prepared for shipping."}
                              {order.status === "shipped" && "Your package is on its way!"}
                              {order.status === "delivered" && "Your package has been delivered successfully."}
                            </p>
                          )}
                          {isCompleted && index < currentStepIndex && (
                            <p className="text-sm text-muted-foreground mt-1">
                              Completed
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tracking Number */}
              {order.tracking && (
                <div className="mt-6 pt-6 border-t">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Tracking Number</p>
                      <p className="font-mono font-medium">{order.tracking}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={copyTrackingNumber}>
                        <Copy className="h-4 w-4 mr-1" />
                        Copy
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Track
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Order Items */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">Order Items</h2>
              
              <div className="space-y-4">
                {getOrderedProducts().map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <img
                      src={item.product?.images[0] || "/placeholder.svg"}
                      alt={item.product?.title}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <Link
                        to={`/product/${item.productId}`}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {item.product?.title || item.productId}
                      </Link>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                      <p className="font-semibold mt-1">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Shipping Address */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Shipping Address
              </h2>
              <div className="text-muted-foreground">
                <p className="font-medium text-foreground">John Doe</p>
                <p>{order.shipping.address}</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">Need Help?</h2>
              <div className="space-y-3">
                <a href="tel:+1234567890" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                  <Phone className="h-4 w-4" />
                  +1 (234) 567-890
                </a>
                <a href="mailto:support@luxestore.com" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                  <Mail className="h-4 w-4" />
                  support@luxestore.com
                </a>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Contact Support
              </Button>
            </div>

            {/* Order Summary */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${(order.total - 9.99).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>$9.99</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between pt-2 border-t font-semibold text-lg">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
