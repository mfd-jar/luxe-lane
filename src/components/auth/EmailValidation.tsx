import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { Check, X, AlertCircle } from "lucide-react";

interface EmailValidationProps {
  email: string;
  showValidation?: boolean;
}

export function validateEmail(email: string): { valid: boolean; message: string } {
  if (!email) {
    return { valid: false, message: "" };
  }

  // Basic format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, message: "Invalid email format" };
  }

  // Check for common typos in domain
  const commonDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com"];
  const domain = email.split("@")[1]?.toLowerCase();
  
  const typoSuggestions: Record<string, string> = {
    "gmial.com": "gmail.com",
    "gmal.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gmail.co": "gmail.com",
    "gmil.com": "gmail.com",
    "yahooo.com": "yahoo.com",
    "yaho.com": "yahoo.com",
    "hotmal.com": "hotmail.com",
    "hotmial.com": "hotmail.com",
    "outlok.com": "outlook.com",
    "outloo.com": "outlook.com",
  };

  if (domain && typoSuggestions[domain]) {
    return {
      valid: false,
      message: `Did you mean ${email.split("@")[0]}@${typoSuggestions[domain]}?`,
    };
  }

  return { valid: true, message: "Email looks good!" };
}

export function EmailValidation({ email, showValidation = true }: EmailValidationProps) {
  const validation = useMemo(() => validateEmail(email), [email]);

  if (!email || !showValidation) {
    return null;
  }

  return (
    <div
      className={cn(
        "mt-2 flex items-center gap-1.5 text-xs transition-all",
        validation.valid ? "text-green-500" : "text-destructive"
      )}
    >
      {validation.valid ? (
        <Check className="h-3.5 w-3.5" />
      ) : (
        <AlertCircle className="h-3.5 w-3.5" />
      )}
      <span>{validation.message}</span>
    </div>
  );
}
