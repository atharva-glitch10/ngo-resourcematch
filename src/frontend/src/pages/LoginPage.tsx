import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  HeartHandshake,
  Loader2,
  Shield,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import { SiInternetcomputer } from "react-icons/si";

const FEATURES = [
  {
    icon: Users,
    title: "Volunteer Management",
    desc: "Track skills, availability, and deployment across all your teams.",
  },
  {
    icon: BarChart3,
    title: "Community Needs Analysis",
    desc: "Identify priority areas and match resources to critical demands.",
  },
  {
    icon: Shield,
    title: "Smart Matching Engine",
    desc: "Automatically pair the right volunteers with the right tasks.",
  },
];

export default function LoginPage() {
  const { login, isAuthenticated, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-secondary">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <div>
            <p className="text-base font-bold text-sidebar-foreground">
              NGO ResourceMatch
            </p>
            <p className="text-xs text-sidebar-foreground/60">
              Smart Allocation Platform
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-sidebar-foreground leading-tight">
              Coordinate volunteers.
              <br />
              Serve communities.
              <br />
              <span className="text-primary">Make impact.</span>
            </h2>
            <p className="mt-4 text-sm text-sidebar-foreground/70 leading-relaxed max-w-sm">
              A unified platform for NGOs to collect community data, prioritize
              needs, and intelligently match the right volunteers to the right
              tasks.
            </p>
          </div>

          <div className="space-y-4">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-sidebar-foreground">
                      {f.title}
                    </p>
                    <p className="text-xs text-sidebar-foreground/60 mt-0.5">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-sidebar-foreground/40">
          © {new Date().getFullYear()} NGO ResourceMatch. Built for humanitarian
          coordination.
        </p>
      </div>

      {/* Right panel — login */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <div className="flex lg:hidden flex-col items-center gap-3 mb-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-elevated">
            <HeartHandshake className="h-8 w-8" />
          </div>
          <p className="text-xl font-bold text-foreground">NGO ResourceMatch</p>
          <p className="text-sm text-muted-foreground">
            Smart Resource Allocation for NGOs
          </p>
        </div>

        <div className="w-full max-w-sm">
          <div className="card-outline p-8 shadow-elevated space-y-8">
            <div className="hidden lg:block space-y-1.5">
              <h1 className="text-2xl font-bold text-foreground">
                Welcome back
              </h1>
              <p className="text-sm text-muted-foreground">
                Sign in to access your NGO dashboard
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1">
                <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
                  Secure Login
                </p>
                <p className="text-xs text-muted-foreground">
                  We use Internet Identity — a privacy-preserving, passwordless
                  login system. Your data stays safe with cryptographic
                  authentication.
                </p>
              </div>

              <Button
                data-ocid="login.submit_button"
                onClick={login}
                disabled={isLoggingIn || isInitializing}
                className="w-full gap-2.5 h-11 text-sm font-semibold"
                size="lg"
              >
                {isLoggingIn || isInitializing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <SiInternetcomputer className="h-4 w-4" />
                )}
                {isInitializing
                  ? "Initializing..."
                  : isLoggingIn
                    ? "Connecting..."
                    : "Sign in with Internet Identity"}
              </Button>
            </div>

            <div className="pt-2 border-t border-border">
              <p className="text-xs text-center text-muted-foreground">
                NGO staff only. Unauthorized access is prohibited.
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Built with{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
