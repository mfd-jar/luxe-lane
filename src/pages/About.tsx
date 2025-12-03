import { Link } from "react-router-dom";
import { Award, Users, Globe, ShieldCheck, Truck, HeartHandshake, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "10M+", label: "Happy Customers" },
  { value: "50K+", label: "Products" },
  { value: "150+", label: "Countries" },
  { value: "24/7", label: "Support" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Every product undergoes rigorous quality checks before reaching you.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Lightning-fast shipping with real-time tracking on all orders.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description: "Your satisfaction is our priority. Easy returns and dedicated support.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Shipping to over 150 countries with local payment options.",
  },
];

const team = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
  },
  {
    name: "Michael Chen",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
  },
  {
    name: "Emily Davis",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300",
  },
  {
    name: "James Wilson",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 luxury-gradient opacity-90" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920')] bg-cover bg-center mix-blend-overlay opacity-30" />
        <div className="container mx-auto px-4 relative z-10 text-center text-primary-foreground">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            About LuxeStore
          </h1>
          <p className="text-xl opacity-80 max-w-3xl mx-auto">
            Redefining online shopping with premium products, exceptional service, and an unwavering commitment to quality.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 -mt-16 relative z-20">
        <div className="container mx-auto px-4">
          <div className="glass rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-display font-bold text-primary">{stat.value}</p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2020, LuxeStore began with a simple vision: to create a shopping experience that combines the convenience of online retail with the personalized service of a boutique store.
                </p>
                <p>
                  What started as a small team of passionate entrepreneurs has grown into a global marketplace serving millions of customers worldwide. We've stayed true to our core belief that everyone deserves access to quality products at fair prices.
                </p>
                <p>
                  Today, we partner with over 10,000 trusted brands and artisans, carefully curating each product to ensure it meets our high standards. Our commitment to excellence has earned us the trust of customers in 150+ countries.
                </p>
              </div>
              <Button asChild className="mt-6">
                <Link to="/products">
                  Explore Our Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
                alt="Our Story"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 glass rounded-xl p-4 flex items-center gap-3">
                <Award className="h-10 w-10 text-accent" />
                <div>
                  <p className="font-semibold">Award Winning</p>
                  <p className="text-sm text-muted-foreground">Best E-commerce 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div key={i} className="glass rounded-xl p-6 text-center hover-lift">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind LuxeStore
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="glass rounded-xl p-6 text-center group">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="luxury-gradient rounded-2xl p-12 text-center text-primary-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-80" />
            <h2 className="text-3xl font-display font-bold mb-4">Join Our Community</h2>
            <p className="opacity-80 max-w-2xl mx-auto mb-6">
              Be part of a community that values quality, sustainability, and exceptional shopping experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="secondary" size="lg">
                <Link to="/register">Create Account</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
