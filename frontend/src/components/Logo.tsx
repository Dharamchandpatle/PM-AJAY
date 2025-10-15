import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export const Logo = ({ className, showText = true, size = "md" }: LogoProps) => {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12"
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl"
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <img
        src="https://pmajay.dosje.gov.in/public/latest/images/logo.png"
        alt="PM-AJAY Logo"
        className={cn(sizeClasses[size], "object-contain")}
        onError={(e) => {
          // Fallback to placeholder if image fails to load
          e.currentTarget.src = "/placeholder.svg";
        }}
      />
      {showText && (
        <span className={cn("font-heading font-bold text-foreground", textSizeClasses[size])}>
          PM-AJAY
        </span>
      )}
    </div>
  );
};