
import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, EyeOff, Layers3 } from "lucide-react";

import { loginSchema } from "../../validation/auth.schema";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import authService from "../../services/authService";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../store/authSlice";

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

function Login() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
const auth = useSelector((state) => state.auth);

console.log("Authenticated User:", auth.user);
console.log("Token:", auth.token);
console.log("Login Status:", auth.isAuthenticated);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  // Backend API integration will be added in the next milestone.
  

const onSubmit = async (data) => {
  try {
    const payload = {
      email: data.email.trim().toLowerCase(),
      password: data.password,
    };

    const response = await authService.login(payload);

    const user = response.data?.user;
    const token = response.data?.token;

    if (!token || !user) {
      throw new Error("Invalid login response from server.");
    }

    // Save token according to Remember Me
    if (data.remember) {
      localStorage.setItem("taskflow_token", token);
      sessionStorage.removeItem("taskflow_token");
    } else {
      sessionStorage.setItem("taskflow_token", token);
      localStorage.removeItem("taskflow_token");
    }

    // Update Redux authentication state
    dispatch(
      setCredentials({
        user,
        token,
      })
    );

    toast.success("Login successful!");

    navigate("/dashboard");
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Unable to login. Please try again.";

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
        <title>Sign in | TaskFlow</title>
        <meta
          name="description"
          content="Sign in to TaskFlow to manage projects and collaborate with your team."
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
              Every project, one calm workspace.
            </h1>

            <p className="mt-5 text-base leading-7 text-teal-100/80">
              Plan work, assign tasks and track progress with your team,
              without the clutter.
            </p>
          </motion.div>

          <p className="text-sm text-teal-100/60">
            © {new Date().getFullYear()} TaskFlow
          </p>
        </aside>

        {/* Form Panel */}
        <main className="flex items-center justify-center px-5 py-10 sm:px-8">
          <motion.div
            {...pageAnimation}
            className="w-full max-w-sm"
          >
            <Logo className="mb-10 lg:hidden" />

            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Sign in
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Welcome back. Enter your details to open your workspace.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-8 space-y-5"
            >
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
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email")}
                  className={`${inputClass} ${
                    errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""
                  }`}
                />

                <div id="email-error">
                  <FieldError message={errors.email?.message} />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="rounded text-sm font-medium text-teal-800 hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? "password-error" : undefined
                    }
                    {...register("password")}
                    className={`${inputClass} pr-11 ${
                      errors.password
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                        : ""
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-slate-400 transition hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700"
                  >
                    {showPassword ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div id="password-error">
                  <FieldError message={errors.password?.message} />
                </div>
              </div>

              {/* Remember Me */}
              <label
                htmlFor="remember"
                className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600"
              >
                <input
                  id="remember"
                  type="checkbox"
                  {...register("remember")}
                  className="h-4 w-4 rounded border-slate-300 accent-teal-800"
                />

                Keep me signed in
              </label>

              {/* Submit Button */}
              <motion.button
                whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 px-4 py-3 text-[15px] font-semibold text-white transition hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Signing in..." : "Sign in"}

                {!isSubmitting && (
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                )}
              </motion.button>
            </form>

            {/* Signup Navigation */}
            <p className="mt-8 text-center text-sm text-slate-500">
              New to TaskFlow?{" "}
              <Link
                to="/signup"
                className="rounded font-semibold text-teal-800 hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                Create an account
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

export default Login;
