import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["123 Commerce Street", "New York, NY 10001"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+1 (800) 123-4567", "+1 (800) 987-6543"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["support@luxestore.com", "sales@luxestore.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon - Fri: 9AM - 8PM", "Sat - Sun: 10AM - 6PM"],
  },
];

const subjects = [
  "General Inquiry",
  "Order Support",
  "Product Question",
  "Return/Refund",
  "Partnership",
  "Other",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="luxury-gradient text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Get in Touch
          </h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto">
            Have a question or need assistance? We're here to help. Reach out to us and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-20 mb-12">
          {contactInfo.map((info, i) => (
            <div key={i} className="glass rounded-xl p-6 text-center hover-lift">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <info.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{info.title}</h3>
              {info.lines.map((line, j) => (
                <p key={j} className="text-sm text-muted-foreground">{line}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass rounded-xl p-8">
            <h2 className="text-2xl font-display font-bold mb-6">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="subject">Subject</Label>
                <Select
                  value={formData.subject}
                  onValueChange={(value) => setFormData({ ...formData, subject: value })}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="mt-1.5 min-h-[150px]"
                />
              </div>

              <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Map / Additional Info */}
          <div className="space-y-6">
            {/* Map Placeholder */}
            <div className="glass rounded-xl overflow-hidden h-64 lg:h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25280949928!2d-74.11976389828461!3d40.69766374859258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1635959481000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Store Location"
              />
            </div>

            {/* FAQ Quick Links */}
            <div className="glass rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-4">Quick Help</h3>
              <div className="space-y-3">
                {[
                  { question: "How do I track my order?", link: "/faq#tracking" },
                  { question: "What's your return policy?", link: "/faq#returns" },
                  { question: "How do I become a seller?", link: "/faq#selling" },
                  { question: "Payment methods accepted?", link: "/faq#payment" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    className="block p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-sm"
                  >
                    {item.question}
                  </a>
                ))}
              </div>
            </div>

            {/* Live Chat CTA */}
            <div className="glass rounded-xl p-6 text-center">
              <MessageSquare className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold text-lg mb-2">Need Immediate Help?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Our support team is available 24/7 via live chat
              </p>
              <Button variant="outline" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Start Live Chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
