import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function CheckoutSuccess() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
          <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
        </div>
        
        <h1 className="text-4xl font-display font-bold mb-4">Order Confirmed!</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Thank you for your purchase. Your order has been successfully placed.
        </p>

        <div className="glass rounded-xl p-8 mb-8">
          <h2 className="text-lg font-semibold mb-4">What's Next?</h2>
          <ul className="text-left space-y-3 text-muted-foreground">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              You'll receive an order confirmation email shortly
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              Track your order status in your orders page
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              Estimated delivery: 3-5 business days
            </li>
          </ul>
        </div>

        <div className="flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link to="/orders">View Orders</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
