import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";

interface PasswordStrengthIndicatorProps {
  password: string;
}

interface PasswordRequirement {
  label: string;
  test: (password: string) => boolean;
}

const requirements: PasswordRequirement[] = [
  { label: "At least 8 characters", test: (p) => p.length >= 8 },
  { label: "One uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "One lowercase letter", test: (p) => /[a-z]/.test(p) },
  { label: "One number", test: (p) => /\d/.test(p) },
  { label: "One special character", test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
];

export function PasswordStrengthIndicator({ password }: PasswordStrengthIndicatorProps) {
  const { strength, score, metRequirements } = useMemo(() => {
    const metReqs = requirements.filter((req) => req.test(password));
    const score = metReqs.length;
    
    let strength: "weak" | "fair" | "good" | "strong" | "none" = "none";
    if (password.length === 0) {
      strength = "none";
    } else if (score <= 2) {
      strength = "weak";
    } else if (score === 3) {
      strength = "fair";
    } else if (score === 4) {
      strength = "good";
    } else {
      strength = "strong";
    }
    
    return { strength, score, metRequirements: metReqs };
  }, [password]);

  if (password.length === 0) {
    return null;
  }

  const strengthColors = {
    none: "bg-muted",
    weak: "bg-destructive",
    fair: "bg-orange-500",
    good: "bg-yellow-500",
    strong: "bg-green-500",
  };

  const strengthLabels = {
    none: "",
    weak: "Weak",
    fair: "Fair",
    good: "Good",
    strong: "Strong",
  };

  return (
    <div className="mt-3 space-y-3">
      {/* Strength Bar */}
      <div className="space-y-1.5">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((level) => (
            <div
              key={level}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-all duration-300",
                level <= score ? strengthColors[strength] : "bg-muted"
              )}
            />
          ))}
        </div>
        <div className="flex justify-between items-center">
          <span
            className={cn(
              "text-xs font-medium transition-colors",
              strength === "weak" && "text-destructive",
              strength === "fair" && "text-orange-500",
              strength === "good" && "text-yellow-600",
              strength === "strong" && "text-green-500"
            )}
          >
            {strengthLabels[strength]}
          </span>
          <span className="text-xs text-muted-foreground">
            {score}/{requirements.length} requirements
          </span>
        </div>
      </div>

      {/* Requirements Checklist */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        {requirements.map((req) => {
          const isMet = req.test(password);
          return (
            <div
              key={req.label}
              className={cn(
                "flex items-center gap-1.5 text-xs transition-colors",
                isMet ? "text-green-500" : "text-muted-foreground"
              )}
            >
              {isMet ? (
                <Check className="h-3 w-3" />
              ) : (
                <X className="h-3 w-3" />
              )}
              <span>{req.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function validatePasswordStrength(password: string): boolean {
  return requirements.every((req) => req.test(password));
}
