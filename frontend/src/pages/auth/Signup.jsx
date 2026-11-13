
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Layers3,
} from "lucide-react";

import { signupSchema } from "../../validation/auth.schema";
import authService from "../../services/authService";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-[15px] text-slate-900 " +
  "placeholder:text-slate-400 outline-none transition " +
  "focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10";

function Logo({ className = "", dark = false }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
          dark ? "bg-white text-teal-900" : "bg-teal-800 text-white"
        }`}
      >
        <Layers3 size={20} aria-hidden="true" />
      </span>

      <span
        className={`text-lg font-semibold tracking-tight ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        TaskFlow
      </span>
    </div>
  );
}

function FieldError({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ opacity: 0, height: 0, y: -5 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: -5 }}
          className="mt-1.5 overflow-hidden text-xs font-medium text-red-600"
          role="alert"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Signup() {
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false,
    },
  });

  const password = watch("password", "");

  const passwordStrength =
    password.length === 0
      ? 0
      : password.length < 8
      ? 1
      : password.length < 12
      ? 2
      : 3;

  const strengthLabels = ["", "Weak", "Medium", "Strong"];

  const strengthColors = [
    "",
    "bg-red-500",
    "bg-yellow-500",
    "bg-green-600",
  ];

  
const onSubmit = async (data) => {
  try {
    const payload = {
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password,
    };

    const response = await authService.signup(payload);

    console.log("Signup API Response:", response);

    const token = response.data?.token;

    if (!token) {
      throw new Error("Authentication token was not returned.");
    }

    localStorage.setItem("taskflow_token", token);

    toast.success("Account created successfully!");

    navigate("/login");
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Unable to create your account. Please try again.";

    toast.error(message);
  }
};


  const pageAnimation = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
      };

  return (
    <>
      <Helmet>
        <title>Create account | TaskFlow</title>
        <meta
          name="description"
          content="Create your TaskFlow account and start organizing projects with your team."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <div
        className="grid min-h-screen bg-white lg:grid-cols-[1fr_1.1fr]"
        style={{
          fontFamily: "'Instrument Sans', system-ui, sans-serif",
        }}
      >
        {/* Brand Panel */}
        <aside className="relative hidden flex-col justify-between bg-teal-900 p-12 text-white lg:flex xl:p-16">
          <Logo dark />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-md"
          >
            <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight xl:text-5xl">
              Set up your team's workspace in minutes.
            </h1>

            <p className="mt-5 text-base leading-7 text-teal-100/80">
              Create an account, invite your team and start organizing
              projects today.
            </p>
          </motion.div>

          <p className="text-sm text-teal-100/60">
            © {new Date().getFullYear()} TaskFlow
          </p>
        </aside>

        {/* Form Panel */}
        <main className="flex items-center justify-center px-5 py-10 sm:px-8">
          <motion.div {...pageAnimation} className="w-full max-w-sm">
            <Logo className="mb-8 lg:hidden" />

            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              It takes less than a minute. No credit card needed.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-7 space-y-4"
            >
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Full name
                </label>

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  {...register("name")}
                  className={`${inputClass} ${
                    errors.name ? "border-red-500" : ""
                  }`}
                />

                <FieldError message={errors.name?.message} />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                  className={`${inputClass} ${
                    errors.email ? "border-red-500" : ""
                  }`}
                />

                <FieldError message={errors.email?.message} />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    aria-invalid={Boolean(errors.password)}
                    {...register("password")}
                    className={`${inputClass} pr-11 ${
                      errors.password ? "border-red-500" : ""
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <FieldError message={errors.password?.message} />

                {password.length > 0 && (
                  <div className="mt-2">
                    <div className="flex gap-1.5">
                      {[1, 2, 3].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded-full ${
                            passwordStrength >= level
                              ? strengthColors[passwordStrength]
                              : "bg-slate-200"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-1 text-xs text-slate-500">
                      Password strength: {strengthLabels[passwordStrength]}
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Confirm password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    {...register("confirmPassword")}
                    className={`${inputClass} pr-11 ${
                      errors.confirmPassword ? "border-red-500" : ""
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    aria-pressed={showConfirmPassword}
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 hover:text-slate-700"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <FieldError message={errors.confirmPassword?.message} />
              </div>

              {/* Terms */}
              <div>
                <label
                  htmlFor="termsAccepted"
                  className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-600"
                >
                  <input
                    id="termsAccepted"
                    type="checkbox"
                    {...register("termsAccepted")}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-teal-800"
                  />

                  <span>
                    I agree to the{" "}
                    <Link to="/terms" className="font-medium text-teal-800">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="font-medium text-teal-800">
                      Privacy Policy
                    </Link>.
                  </span>
                </label>

                <FieldError message={errors.termsAccepted?.message} />
              </div>

              {/* Submit */}
              <motion.button
                whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 px-4 py-3 text-[15px] font-semibold text-white transition hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Creating account..." : "Create account"}

                {!isSubmitting && (
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                )}
              </motion.button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="rounded font-semibold text-teal-800 hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                Sign in
              </Link>
            </p>

            <p className="mt-10 text-center text-xs text-slate-400 lg:hidden">
              © {new Date().getFullYear()} TaskFlow
            </p>
          </motion.div>
        </main>
      </div>
    </>
  );
}

export default Signup;
