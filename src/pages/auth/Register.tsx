import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { PasswordStrengthIndicator, validatePasswordStrength } from "@/components/auth/PasswordStrengthIndicator";
import { EmailValidation, validateEmail } from "@/components/auth/EmailValidation";
import { useAuth } from "@/contexts/AuthContext";
import {
  User,
  Store,
  Mail,
  Lock,
  Phone,
  MapPin,
  Building2,
  Tag,
  FileText,
  Upload,
  ChevronRight,
  ChevronLeft,
  Check,
  Camera,
  Globe,
  Instagram,
  Facebook,
  Eye,
  EyeOff,
  X,
  Loader2,
} from "lucide-react";

interface BuyerFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  avatar: string;
  address: string;
  city: string;
  country: string;
  dateOfBirth: string;
}

interface SellerFormData {
  ownerName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  storeName: string;
  brandName: string;
  logo: string;
  description: string;
  businessAddress: string;
  city: string;
  country: string;
  website: string;
  instagram: string;
  facebook: string;
  taxId: string;
}

export default function Register() {
  const navigate = useNavigate();
  const { signUp, isAuthenticated } = useAuth();
  const [role, setRole] = useState<"buyer" | "seller" | null>(null);
  const [step, setStep] = useState(1);
  const [avatarPreview, setAvatarPreview] = useState<string>("");
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already authenticated
  if (isAuthenticated) {
    navigate("/");
    return null;
  }

  const [buyerData, setBuyerData] = useState<BuyerFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    avatar: "",
    address: "",
    city: "",
    country: "",
    dateOfBirth: "",
  });

  const [sellerData, setSellerData] = useState<SellerFormData>({
    ownerName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    storeName: "",
    brandName: "",
    logo: "",
    description: "",
    businessAddress: "",
    city: "",
    country: "",
    website: "",
    instagram: "",
    facebook: "",
    taxId: "",
  });

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "avatar" | "logo"
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (type === "avatar") {
          setAvatarPreview(result);
          setBuyerData({ ...buyerData, avatar: result });
        } else {
          setLogoPreview(result);
          setSellerData({ ...sellerData, logo: result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (role === "buyer") {
      const emailValidation = validateEmail(buyerData.email);
      if (!emailValidation.valid) {
        toast.error("Please enter a valid email address");
        return;
      }
      if (!validatePasswordStrength(buyerData.password)) {
        toast.error("Password doesn't meet all requirements");
        return;
      }
      if (buyerData.password !== buyerData.confirmPassword) {
        toast.error("Passwords don't match");
        return;
      }

      setIsLoading(true);
      const { error } = await signUp(buyerData.email, buyerData.password, {
        full_name: buyerData.name,
        phone: buyerData.phone,
        avatar_url: buyerData.avatar,
        role: 'buyer',
        address: {
          street: buyerData.address,
          city: buyerData.city,
          country: buyerData.country,
        },
      });
      setIsLoading(false);

      if (error) {
        if (error.message.includes("already registered")) {
          toast.error("This email is already registered. Please sign in.");
        } else {
          toast.error(error.message);
        }
        return;
      }

      navigate("/");
    } else {
      const emailValidation = validateEmail(sellerData.email);
      if (!emailValidation.valid) {
        toast.error("Please enter a valid email address");
        return;
      }
      if (!validatePasswordStrength(sellerData.password)) {
        toast.error("Password doesn't meet all requirements");
        return;
      }
      if (sellerData.password !== sellerData.confirmPassword) {
        toast.error("Passwords don't match");
        return;
      }

      setIsLoading(true);
      const { error } = await signUp(sellerData.email, sellerData.password, {
        full_name: sellerData.ownerName,
        phone: sellerData.phone,
        role: 'seller',
        store_name: sellerData.storeName,
        brand_name: sellerData.brandName,
        logo_url: sellerData.logo,
        store_description: sellerData.description,
        business_type: 'business',
        address: {
          street: sellerData.businessAddress,
          city: sellerData.city,
          country: sellerData.country,
        },
        social_links: {
          website: sellerData.website,
          instagram: sellerData.instagram,
          facebook: sellerData.facebook,
        },
      });
      setIsLoading(false);

      if (error) {
        if (error.message.includes("already registered")) {
          toast.error("This email is already registered. Please sign in.");
        } else {
          toast.error(error.message);
        }
        return;
      }

      navigate("/");
    }
  };

  const nextStep = () => {
    if (role === "buyer") {
      if (step === 1) {
        if (!buyerData.name || !buyerData.email) {
          toast.error("Please fill in required fields");
          return;
        }
        const emailValidation = validateEmail(buyerData.email);
        if (!emailValidation.valid) {
          toast.error(emailValidation.message || "Please enter a valid email");
          return;
        }
      }
      if (step === 2 && (!buyerData.password || !buyerData.confirmPassword)) {
        toast.error("Please fill in password fields");
        return;
      }
    } else {
      if (step === 1) {
        if (!sellerData.ownerName || !sellerData.email) {
          toast.error("Please fill in required fields");
          return;
        }
        const emailValidation = validateEmail(sellerData.email);
        if (!emailValidation.valid) {
          toast.error(emailValidation.message || "Please enter a valid email");
          return;
        }
      }
      if (step === 2 && (!sellerData.storeName || !sellerData.brandName)) {
        toast.error("Please fill in store details");
        return;
      }
      if (step === 3 && (!sellerData.password || !sellerData.confirmPassword)) {
        toast.error("Please fill in password fields");
        return;
      }
    }
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const totalSteps = role === "buyer" ? 3 : 4;

  // Role Selection Screen
  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <div className="w-20 h-20 mx-auto mb-6 gold-gradient rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-3xl">L</span>
            </div>
            <h1 className="text-4xl font-display font-bold mb-3">
              Join Our Marketplace
            </h1>
            <p className="text-muted-foreground text-lg">
              Choose how you want to use our platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Buyer Card */}
            <button
              onClick={() => {
                setRole("buyer");
                setStep(1);
              }}
              className="group glass rounded-2xl p-8 text-left hover:border-accent border-2 border-transparent transition-all duration-300 hover-lift"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">I'm a Buyer</h3>
              <p className="text-muted-foreground mb-4">
                Discover and purchase premium products from our curated
                marketplace
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  Browse exclusive collections
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  Secure checkout & tracking
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  Personalized recommendations
                </li>
              </ul>
            </button>

            {/* Seller Card */}
            <button
              onClick={() => {
                setRole("seller");
                setStep(1);
              }}
              className="group glass rounded-2xl p-8 text-left hover:border-accent border-2 border-transparent transition-all duration-300 hover-lift"
            >
              <div className="w-16 h-16 rounded-xl gold-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Store className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">I'm a Seller</h3>
              <p className="text-muted-foreground mb-4">
                Start your own store and reach millions of potential customers
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  Custom storefront & branding
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  Advanced analytics dashboard
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  Global payment processing
                </li>
              </ul>
            </button>
          </div>

          <div className="text-center mt-8 text-sm">
            <span className="text-muted-foreground">
              Already have an account?{" "}
            </span>
            <Link
              to="/login"
              className="text-accent hover:underline font-medium"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Buyer Registration Form
  if (role === "buyer") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <button
              onClick={() => setRole(null)}
              className="text-muted-foreground hover:text-foreground text-sm mb-4 inline-flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to role selection
            </button>
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <User className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-display font-bold mb-2">
              Create Buyer Account
            </h1>
            <p className="text-muted-foreground">
              Step {step} of {totalSteps}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="flex gap-2 mb-8">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-all",
                  i < step ? "bg-accent" : "bg-muted"
                )}
              />
            ))}
          </div>

          <form onSubmit={handleSubmit} className="glass rounded-2xl p-8">
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <User className="h-5 w-5 text-accent" />
                  Personal Information
                </h2>

                {/* Avatar Upload */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div
                      className={cn(
                        "w-24 h-24 rounded-full overflow-hidden border-4 border-dashed border-muted-foreground/30 flex items-center justify-center bg-muted",
                        avatarPreview && "border-accent border-solid"
                      )}
                    >
                      {avatarPreview ? (
                        <img
                          src={avatarPreview}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Camera className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>
                    <label className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent flex items-center justify-center cursor-pointer hover:bg-accent/90 transition-colors">
                      <Upload className="h-4 w-4 text-accent-foreground" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, "avatar")}
                      />
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      placeholder="John Doe"
                      className="pl-10"
                      value={buyerData.name}
                      onChange={(e) =>
                        setBuyerData({ ...buyerData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="pl-10"
                      value={buyerData.email}
                      onChange={(e) =>
                        setBuyerData({ ...buyerData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <EmailValidation email={buyerData.email} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 234 567 890"
                        className="pl-10"
                        value={buyerData.phone}
                        onChange={(e) =>
                          setBuyerData({ ...buyerData, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input
                      id="dob"
                      type="date"
                      value={buyerData.dateOfBirth}
                      onChange={(e) =>
                        setBuyerData({
                          ...buyerData,
                          dateOfBirth: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Security */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Lock className="h-5 w-5 text-accent" />
                  Security
                </h2>

                <div className="space-y-2">
                  <Label htmlFor="password">
                    Password <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 pr-10"
                      value={buyerData.password}
                      onChange={(e) =>
                        setBuyerData({ ...buyerData, password: e.target.value })
                      }
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <PasswordStrengthIndicator password={buyerData.password} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">
                    Confirm Password <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 pr-10"
                      value={buyerData.confirmPassword}
                      onChange={(e) =>
                        setBuyerData({
                          ...buyerData,
                          confirmPassword: e.target.value,
                        })
                      }
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {buyerData.confirmPassword && (
                    <div
                      className={cn(
                        "flex items-center gap-1.5 text-xs mt-2",
                        buyerData.password === buyerData.confirmPassword
                          ? "text-green-500"
                          : "text-destructive"
                      )}
                    >
                      {buyerData.password === buyerData.confirmPassword ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Passwords match</span>
                        </>
                      ) : (
                        <>
                          <X className="h-3.5 w-3.5" />
                          <span>Passwords don't match</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Address */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  Address (Optional)
                </h2>

                <div className="space-y-2">
                  <Label htmlFor="address">Street Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="address"
                      placeholder="123 Main Street"
                      className="pl-10"
                      value={buyerData.address}
                      onChange={(e) =>
                        setBuyerData({ ...buyerData, address: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      placeholder="New York"
                      value={buyerData.city}
                      onChange={(e) =>
                        setBuyerData({ ...buyerData, city: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      placeholder="United States"
                      value={buyerData.country}
                      onChange={(e) =>
                        setBuyerData({ ...buyerData, country: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  className="flex-1"
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              )}
              {step < totalSteps ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 gold-gradient text-white"
                >
                  Continue
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button type="submit" className="flex-1 gold-gradient text-white">
                  Create Account
                  <Check className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>

            <div className="text-center mt-6 text-sm">
              <span className="text-muted-foreground">
                Already have an account?{" "}
              </span>
              <Link
                to="/login"
                className="text-accent hover:underline font-medium"
              >
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Seller Registration Form
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={() => setRole(null)}
            className="text-muted-foreground hover:text-foreground text-sm mb-4 inline-flex items-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to role selection
          </button>
          <div className="w-16 h-16 mx-auto mb-4 gold-gradient rounded-2xl flex items-center justify-center">
            <Store className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold mb-2">
            Create Seller Account
          </h1>
          <p className="text-muted-foreground">
            Step {step} of {totalSteps}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-all",
                i < step ? "bg-accent" : "bg-muted"
              )}
            />
          ))}
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8">
          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-accent" />
                Owner Information
              </h2>

              <div className="space-y-2">
                <Label htmlFor="ownerName">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="ownerName"
                    placeholder="John Doe"
                    className="pl-10"
                    value={sellerData.ownerName}
                    onChange={(e) =>
                      setSellerData({ ...sellerData, ownerName: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sellerEmail">
                  Email <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="sellerEmail"
                    type="email"
                    placeholder="business@example.com"
                    className="pl-10"
                    value={sellerData.email}
                    onChange={(e) =>
                      setSellerData({ ...sellerData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <EmailValidation email={sellerData.email} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sellerPhone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="sellerPhone"
                    type="tel"
                    placeholder="+1 234 567 890"
                    className="pl-10"
                    value={sellerData.phone}
                    onChange={(e) =>
                      setSellerData({ ...sellerData, phone: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Store Info */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Store className="h-5 w-5 text-accent" />
                Store Details
              </h2>

              {/* Logo Upload */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div
                    className={cn(
                      "w-28 h-28 rounded-xl overflow-hidden border-4 border-dashed border-muted-foreground/30 flex items-center justify-center bg-muted",
                      logoPreview && "border-accent border-solid"
                    )}
                  >
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Logo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center">
                        <Building2 className="h-8 w-8 text-muted-foreground mx-auto mb-1" />
                        <span className="text-xs text-muted-foreground">
                          Store Logo
                        </span>
                      </div>
                    )}
                  </div>
                  <label className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent flex items-center justify-center cursor-pointer hover:bg-accent/90 transition-colors">
                    <Upload className="h-4 w-4 text-accent-foreground" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e, "logo")}
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeName">
                  Store Name <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Store className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="storeName"
                    placeholder="Elite Fashion Store"
                    className="pl-10"
                    value={sellerData.storeName}
                    onChange={(e) =>
                      setSellerData({ ...sellerData, storeName: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="brandName">
                  Brand Name <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="brandName"
                    placeholder="Your Brand"
                    className="pl-10"
                    value={sellerData.brandName}
                    onChange={(e) =>
                      setSellerData({ ...sellerData, brandName: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Store Description</Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Textarea
                    id="description"
                    placeholder="Tell customers about your store..."
                    className="pl-10 min-h-[100px]"
                    value={sellerData.description}
                    onChange={(e) =>
                      setSellerData({
                        ...sellerData,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Security */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-accent" />
                Security
              </h2>

              <div className="space-y-2">
                <Label htmlFor="sellerPassword">
                  Password <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="sellerPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-10 pr-10"
                    value={sellerData.password}
                    onChange={(e) =>
                      setSellerData({ ...sellerData, password: e.target.value })
                    }
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <PasswordStrengthIndicator password={sellerData.password} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sellerConfirmPassword">
                  Confirm Password <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="sellerConfirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-10 pr-10"
                    value={sellerData.confirmPassword}
                    onChange={(e) =>
                      setSellerData({
                        ...sellerData,
                        confirmPassword: e.target.value,
                      })
                    }
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {sellerData.confirmPassword && (
                  <div
                    className={cn(
                      "flex items-center gap-1.5 text-xs mt-2",
                      sellerData.password === sellerData.confirmPassword
                        ? "text-green-500"
                        : "text-destructive"
                    )}
                  >
                    {sellerData.password === sellerData.confirmPassword ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Passwords match</span>
                      </>
                    ) : (
                      <>
                        <X className="h-3.5 w-3.5" />
                        <span>Passwords don't match</span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Business Info */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-accent" />
                Business Information
              </h2>

              <div className="space-y-2">
                <Label htmlFor="businessAddress">Business Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="businessAddress"
                    placeholder="123 Business Street"
                    className="pl-10"
                    value={sellerData.businessAddress}
                    onChange={(e) =>
                      setSellerData({
                        ...sellerData,
                        businessAddress: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sellerCity">City</Label>
                  <Input
                    id="sellerCity"
                    placeholder="New York"
                    value={sellerData.city}
                    onChange={(e) =>
                      setSellerData({ ...sellerData, city: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sellerCountry">Country</Label>
                  <Input
                    id="sellerCountry"
                    placeholder="United States"
                    value={sellerData.country}
                    onChange={(e) =>
                      setSellerData({ ...sellerData, country: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="taxId">Tax ID / VAT Number</Label>
                <Input
                  id="taxId"
                  placeholder="XX-XXXXXXX"
                  value={sellerData.taxId}
                  onChange={(e) =>
                    setSellerData({ ...sellerData, taxId: e.target.value })
                  }
                />
              </div>

              <div className="pt-4 border-t border-border">
                <h3 className="text-sm font-medium mb-4">Online Presence</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="website"
                        placeholder="https://yourstore.com"
                        className="pl-10"
                        value={sellerData.website}
                        onChange={(e) =>
                          setSellerData({
                            ...sellerData,
                            website: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="instagram">Instagram</Label>
                      <div className="relative">
                        <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="instagram"
                          placeholder="@yourstore"
                          className="pl-10"
                          value={sellerData.instagram}
                          onChange={(e) =>
                            setSellerData({
                              ...sellerData,
                              instagram: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="facebook">Facebook</Label>
                      <div className="relative">
                        <Facebook className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="facebook"
                          placeholder="yourstore"
                          className="pl-10"
                          value={sellerData.facebook}
                          onChange={(e) =>
                            setSellerData({
                              ...sellerData,
                              facebook: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                className="flex-1"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}
            {step < totalSteps ? (
              <Button
                type="button"
                onClick={nextStep}
                className="flex-1 gold-gradient text-white"
              >
                Continue
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button type="submit" className="flex-1 gold-gradient text-white">
                Create Store
                <Check className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>

          <div className="text-center mt-6 text-sm">
            <span className="text-muted-foreground">
              Already have an account?{" "}
            </span>
            <Link
              to="/login"
              className="text-accent hover:underline font-medium"
            >
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
