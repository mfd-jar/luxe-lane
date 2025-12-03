import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, HelpCircle, Package, Truck, CreditCard, RefreshCcw, Store, Shield, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const categories = [
  { id: "orders", icon: Package, label: "Orders & Shipping" },
  { id: "payment", icon: CreditCard, label: "Payment" },
  { id: "returns", icon: RefreshCcw, label: "Returns & Refunds" },
  { id: "selling", icon: Store, label: "Selling" },
  { id: "account", icon: Shield, label: "Account & Security" },
];

const faqs = {
  orders: [
    {
      question: "How can I track my order?",
      answer: "You can track your order by logging into your account and visiting the 'Orders' section. Click on any order to see detailed tracking information including real-time location updates. You'll also receive email notifications at each shipping milestone.",
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping typically takes 5-7 business days. Express shipping delivers within 2-3 business days. Same-day delivery is available in select metropolitan areas for orders placed before 2 PM local time.",
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes! We ship to over 150 countries worldwide. International shipping times vary by destination, typically ranging from 7-21 business days. Import duties and taxes may apply depending on your country's regulations.",
    },
    {
      question: "Can I change my shipping address after placing an order?",
      answer: "You can modify your shipping address within 1 hour of placing your order. After that, please contact our support team immediately. Once an order has shipped, the address cannot be changed.",
    },
  ],
  payment: [
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. For certain regions, we also offer local payment methods like Klarna and Afterpay for buy-now-pay-later options.",
    },
    {
      question: "Is my payment information secure?",
      answer: "Absolutely. We use industry-standard SSL encryption and are PCI DSS compliant. Your payment information is never stored on our servers - all transactions are processed through secure, certified payment gateways.",
    },
    {
      question: "When will I be charged for my order?",
      answer: "Your payment method will be charged immediately when you place your order. For pre-orders, you'll be charged when the item ships. If using Klarna or Afterpay, charges follow their respective payment schedules.",
    },
    {
      question: "Why was my payment declined?",
      answer: "Payment declines can occur for several reasons: insufficient funds, incorrect card details, card expiration, or your bank blocking the transaction. Please verify your information and try again, or contact your bank for assistance.",
    },
  ],
  returns: [
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for most items. Products must be unused, in original packaging, and with all tags attached. Some categories like intimate apparel, personalized items, and final sale products are non-returnable.",
    },
    {
      question: "How do I initiate a return?",
      answer: "To start a return, go to 'Orders' in your account, select the order containing the item(s) you wish to return, and click 'Request Return.' Follow the prompts to print your prepaid shipping label and drop off at any authorized location.",
    },
    {
      question: "How long does it take to receive my refund?",
      answer: "Once we receive your return, refunds are processed within 3-5 business days. The refund will appear on your original payment method within 5-10 additional business days, depending on your bank.",
    },
    {
      question: "Can I exchange an item?",
      answer: "We recommend returning the original item for a refund and placing a new order for the desired item. This ensures you get the correct item as quickly as possible, especially for size or color exchanges.",
    },
  ],
  selling: [
    {
      question: "How do I become a seller?",
      answer: "To become a seller, create an account and select 'Become a Seller' from your dashboard. Complete the application with your business information, verify your identity, and agree to our seller terms. Most applications are reviewed within 24-48 hours.",
    },
    {
      question: "What are the seller fees?",
      answer: "We charge a competitive commission rate of 8-15% depending on the product category. There are no listing fees or monthly subscription charges. You only pay when you make a sale.",
    },
    {
      question: "How do I get paid as a seller?",
      answer: "Payments are processed every two weeks via direct deposit to your bank account. You can track your earnings and pending payouts in the Seller Dashboard. Minimum payout threshold is $10.",
    },
    {
      question: "What products can I sell?",
      answer: "You can sell most physical goods that comply with our community guidelines. Prohibited items include counterfeit goods, weapons, regulated substances, and items that violate intellectual property rights. See our full prohibited items list for details.",
    },
  ],
  account: [
    {
      question: "How do I reset my password?",
      answer: "Click 'Forgot Password' on the login page and enter your email address. You'll receive a password reset link within minutes. For security, this link expires after 24 hours.",
    },
    {
      question: "How do I enable two-factor authentication?",
      answer: "Go to Account Settings > Security > Two-Factor Authentication. You can set up 2FA using an authenticator app (recommended) or SMS. Once enabled, you'll need to enter a code each time you log in from a new device.",
    },
    {
      question: "How can I delete my account?",
      answer: "You can request account deletion from Account Settings > Privacy > Delete Account. Please note this action is permanent and will delete all your data, order history, and saved information. Active orders must be completed or cancelled first.",
    },
    {
      question: "How do you protect my personal information?",
      answer: "We employ industry-leading security measures including encryption, regular security audits, and strict access controls. We never sell your personal information. Review our Privacy Policy for detailed information about data handling.",
    },
  ],
};

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const getAllFaqs = () => {
    return Object.entries(faqs).flatMap(([category, items]) =>
      items.map(item => ({ ...item, category }))
    );
  };

  const filteredFaqs = searchQuery
    ? getAllFaqs().filter(
        faq =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : selectedCategory
    ? faqs[selectedCategory as keyof typeof faqs] || []
    : [];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="luxury-gradient text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <HelpCircle className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Help Center
          </h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto mb-8">
            Find answers to common questions or get in touch with our support team
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value) setSelectedCategory(null);
              }}
              className="pl-12 h-12 bg-background text-foreground"
            />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Categories */}
        {!searchQuery && !selectedCategory && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="glass rounded-xl p-6 text-center hover-lift transition-all group"
              >
                <cat.icon className="h-8 w-8 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" />
                <p className="font-medium">{cat.label}</p>
              </button>
            ))}
          </div>
        )}

        {/* Breadcrumb */}
        {selectedCategory && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <button
              onClick={() => setSelectedCategory(null)}
              className="hover:text-foreground transition-colors"
            >
              All Categories
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">
              {categories.find(c => c.id === selectedCategory)?.label}
            </span>
          </div>
        )}

        {/* FAQ List */}
        {(searchQuery || selectedCategory) && (
          <div className="max-w-3xl mx-auto">
            {searchQuery && (
              <p className="text-muted-foreground mb-6">
                {filteredFaqs.length} results for "{searchQuery}"
              </p>
            )}

            <Accordion type="single" collapsible className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass rounded-xl px-6 border-none"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6">
                    <span className="font-medium">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {filteredFaqs.length === 0 && searchQuery && (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No results found for your search.</p>
                <Button variant="outline" onClick={() => setSearchQuery("")}>
                  Clear Search
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Default State - Popular Topics */}
        {!searchQuery && !selectedCategory && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-display font-bold mb-6">Popular Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {getAllFaqs().slice(0, 6).map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`popular-${index}`}
                  className="glass rounded-xl px-6 border-none"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6">
                    <span className="font-medium">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <Button asChild size="lg">
            <Link to="/contact">Contact Support</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
