import { useState, FormEvent, ChangeEvent } from "react";
import { motion } from "motion/react";
import { AlertCircle, Eye, EyeOff, Film, HelpCircle, Loader2 } from "lucide-react";
import { ValidationError } from "../types";

interface LoginProps {
  onLoginSuccess: (email: string) => void;
  onNavigate: (path: string) => void;
}

export default function Login({ onLoginSuccess, onNavigate }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<ValidationError>({});
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Field touch states for interactive real-time validation helper
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const validateForm = (): boolean => {
    const tempErrors: ValidationError = {};
    let isValid = true;

    if (!email.trim()) {
      tempErrors.email = "Please enter a valid email or phone number.";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      tempErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    if (!password) {
      tempErrors.password = "Your password must contain at least 4 characters.";
      isValid = false;
    } else if (password.length < 4) {
      tempErrors.password = "Your password must be at least 4 characters long.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (emailTouched) {
      // Real-time clearance if valid
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (passwordTouched) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    setPasswordTouched(true);

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      // Call mock REST endpoint at /api/login in the Express backend
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const responseData = await response.json();

      if (response.ok && responseData.success) {
        onLoginSuccess(email);
        onNavigate("/dashboard");
      } else {
        setErrors({
          general: responseData.message || "Invalid Email or Password",
        });
      }
    } catch (networkError) {
      setErrors({
        general: "Unable to reach the server. Please verify your connection or retry.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="relative min-h-screen w-full flex flex-col justify-between bg-black text-white bg-cover bg-center select-none font-sans"
      style={{
        backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.9) 100%), url("https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1920&auto=format&fit=crop")',
      }}
      id="login-page-root"
    >
      {/* Top Header Row */}
      <header className="px-6 md:px-16 py-6 flex items-center justify-between z-10" id="login-header">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("/")} id="login-logo-ctr">
          <Film className="h-8 w-8 text-netflix-red" strokeWidth={2.5} />
          <span className="font-display font-bold text-2xl md:text-3xl tracking-tighter text-netflix-red">
            CINEMA<span className="text-white">STREAM</span>
          </span>
        </div>
      </header>

      {/* Centered Login Card Container */}
      <main className="flex-1 flex items-center justify-center p-4 z-10 mb-10" id="login-main-ctr">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[450px] bg-black/75 md:bg-black/85 p-8 md:p-16 rounded-lg shadow-2xl border border-white/5 backdrop-blur-md"
          id="login-card"
        >
          <h1 className="text-3xl font-bold font-sans tracking-tight mb-7 text-white" id="login-title">
            Sign In
          </h1>

          {/* Backend / Global Error Display */}
          {errors.general && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 p-4 rounded bg-[#e87c03]/90 text-white text-sm flex items-start gap-2.5 shadow-md"
              id="general-error-box"
            >
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-white" />
              <div className="font-medium text-left">
                {errors.general}. <br />
                <span className="text-xs text-white/90 font-light font-sans">
                  Try email: <strong className="font-semibold text-white">admin@netflix.com</strong> & password: <strong className="font-semibold text-white">123456</strong>
                </span>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate id="login-credentials-form">
            {/* Email Field with Floating Label styling effect */}
            <div className="relative group" id="email-field-group">
              <input
                type="email"
                id="email-input"
                name="email"
                value={email}
                onChange={handleEmailChange}
                onBlur={() => setEmailTouched(true)}
                className={`w-full px-5 pt-6 pb-2 rounded text-base text-white floating-input placeholder-transparent transition-all duration-200 ${
                  errors.email && emailTouched ? "border-b-2 border-[#e87c03]" : "border border-white/20"
                }`}
                placeholder="Email Address"
                autoComplete="email"
                disabled={isLoading}
              />
              <label 
                htmlFor="email-input" 
                className="absolute left-5 top-4 text-gray-400 text-sm transition-all duration-200 origin-left 
                           peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                           pointer-events-none group-focus-within:-translate-y-3 group-focus-within:scale-75 group-focus-within:text-gray-300
                           floating-label-shift"
                style={{
                  transform: (email || document.activeElement === document.getElementById("email-input")) ? "translateY(-12px) scale(0.75)" : "none",
                  transformOrigin: "left top"
                }}
              >
                Email Address
              </label>
              
              {/* Context Validation Warning */}
              {errors.email && emailTouched && (
                <div className="flex items-center gap-1.5 mt-1.5 text-xs text-[#e87c03]" id="email-error-feedback">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            {/* Password Field with Hidden Toggle */}
            <div className="relative group" id="password-field-group">
              <input
                type={showPassword ? "text" : "password"}
                id="password-input"
                name="password"
                value={password}
                onChange={handlePasswordChange}
                onBlur={() => setPasswordTouched(true)}
                className={`w-full px-5 pt-6 pb-2 pr-12 rounded text-base text-white floating-input placeholder-transparent transition-all duration-200 ${
                  errors.password && passwordTouched ? "border-b-2 border-[#e87c03]" : "border border-white/20"
                }`}
                placeholder="Password"
                autoComplete="current-password"
                disabled={isLoading}
              />
              <label 
                htmlFor="password-input" 
                className="absolute left-5 top-4 text-gray-400 text-sm transition-all duration-200 origin-left 
                           pointer-events-none group-focus-within:-translate-y-3 group-focus-within:scale-75 group-focus-within:text-gray-300
                           floating-label-shift"
                style={{
                  transform: (password || document.activeElement === document.getElementById("password-input")) ? "translateY(-12px) scale(0.75)" : "none",
                  transformOrigin: "left top"
                }}
              >
                Password
              </label>

              {/* Password visibility lock */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors duration-150 cursor-pointer"
                disabled={isLoading}
                tabIndex={-1}
                id="toggle-password-visibility"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>

              {/* Context Password warning */}
              {errors.password && passwordTouched && (
                <div className="flex items-center gap-1.5 mt-1.5 text-xs text-[#e87c03]" id="password-error-feedback">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.password}</span>
                </div>
              )}
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-netflix-red hover:bg-netflix-dark-red py-3.5 rounded font-semibold text-white text-base tracking-wide transition-all duration-200 mt-4 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              id="signin-submit-btn"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>

            {/* Remember & Help row info */}
            <div className="flex items-center justify-between text-xs text-gray-400 font-medium pt-2" id="remember-help-row">
              <label className="flex items-center gap-2 select-none cursor-pointer" id="remember-me-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-black border-gray-600 text-netflix-red focus:ring-0 focus:ring-offset-0 h-4 w-4 cursor-pointer accent-netflix-red"
                  id="remember-me-checkbox"
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="hover:underline hover:text-white" id="help-link">
                Need help?
              </a>
            </div>
          </form>

          {/* Sign Up / External links mock */}
          <div className="mt-14 space-y-4 text-left" id="card-footer-signup">
            <p className="text-gray-400 text-base" id="new-user-disclaimer">
              New to CinemaStream?{" "}
              <a href="#" className="text-white hover:underline font-semibold" id="disclaimer-signup-link">
                Sign up now.
              </a>
            </p>
            <p className="text-gray-500 text-xs leading-relaxed" id="recaptcha-warning-text">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
              <a href="#" className="text-[#0071eb] hover:underline" id="recaptcha-learn-more">
                Learn more.
              </a>
            </p>
          </div>
        </motion.div>
      </main>

      {/* Styled Footer */}
      <footer className="bg-black/85 py-8 px-6 md:px-16 border-t border-white/10 text-gray-400 text-xs md:text-sm z-10" id="login-footer">
        <div className="max-w-[1000px] mx-auto space-y-6" id="login-footer-container">
          <p className="hover:underline cursor-pointer" id="footer-contact-label">Questions? Call 1-800-892-0000</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="footer-grid-links">
            <a href="#" className="hover:underline">FAQ</a>
            <a href="#" className="hover:underline">Help Center</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Cookie Preferences</a>
            <a href="#" className="hover:underline">Corporate Information</a>
            <a href="#" className="hover:underline">Ad Choices</a>
            <a href="#" className="hover:underline">Media Center</a>
          </div>
          <p className="text-gray-500 text-xs pt-2" id="footer-copyright-credit">
            © 2026 CinemaStream Inc. Designed for premium cinematic simulation.
          </p>
        </div>
      </footer>
    </div>
  );
}
