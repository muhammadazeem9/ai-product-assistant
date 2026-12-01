// import { useState, type FormEvent } from "react";
// import { FiMail, FiLock, FiEye, FiEyeOff, FiCpu } from "react-icons/fi";

// export default function LoginPage() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setError("");

//     if (!email.trim() || !password) {
//       setError("Please enter your email and password.");
//       return;
//     }

//     setError("Authentication will be connected in the next phase.");
//   };

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
//       <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl lg:grid-cols-2">
//         <div className="hidden flex-col justify-between bg-primary p-10 text-white lg:flex">
//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl">
//               <FiCpu />
//             </div>
//             <span className="text-xl font-bold">AI Product Assistant</span>
//           </div>

//           <div className="max-w-sm">
//             <p className="mb-4 text-sm font-medium uppercase tracking-widest text-white/70">
//               Smarter product management
//             </p>
//             <h1 className="text-4xl font-bold leading-tight">
//               Create better product content with AI.
//             </h1>
//             <p className="mt-5 leading-7 text-white/75">
//               Generate SEO-friendly descriptions, manage your product content,
//               and streamline your e-commerce workflow from one workspace.
//             </p>
//           </div>

//           <p className="text-sm text-white/60">
//             AI Product Assistant · Admin Workspace
//           </p>
//         </div>

//         <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
//           <div className="w-full max-w-md">
//             <div className="mb-8 lg:hidden">
//               <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
//                 <FiCpu />
//               </div>
//               <h1 className="text-xl font-bold text-foreground">
//                 AI Product Assistant
//               </h1>
//             </div>

//             <div className="mb-8">
//               <h2 className="text-2xl font-bold text-foreground">
//                 Welcome back
//               </h2>
//               <p className="mt-2 text-sm text-muted-foreground">
//                 Sign in to access your admin dashboard.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-5">
//               <div className="space-y-2">
//                 <label
//                   htmlFor="email"
//                   className="text-sm font-medium text-foreground"
//                 >
//                   Email address
//                 </label>

//                 <div className="relative">
//                   <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
//                   <input
//                     id="email"
//                     type="email"
//                     autoComplete="email"
//                     required
//                     value={email}
//                     onChange={(event) => setEmail(event.target.value)}
//                     placeholder="admin@example.com"
//                     className="w-full rounded-lg border border-border bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-primary"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <label
//                   htmlFor="password"
//                   className="text-sm font-medium text-foreground"
//                 >
//                   Password
//                 </label>

//                 <div className="relative">
//                   <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />

//                   <input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     autoComplete="current-password"
//                     required
//                     value={password}
//                     onChange={(event) => setPassword(event.target.value)}
//                     placeholder="Enter your password"
//                     className="w-full rounded-lg border border-border bg-background py-3 pl-10 pr-11 text-sm text-foreground outline-none transition focus:border-primary"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword((current) => !current)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                     aria-label={
//                       showPassword ? "Hide password" : "Show password"
//                     }
//                   >
//                     {showPassword ? <FiEyeOff /> : <FiEye />}
//                   </button>
//                 </div>
//               </div>

//               <div className="flex items-center justify-between gap-3">
//                 <label className="flex items-center gap-2 text-sm text-muted-foreground">
//                   <input
//                     type="checkbox"
//                     checked={rememberMe}
//                     onChange={(event) => setRememberMe(event.target.checked)}
//                     className="h-4 w-4 rounded border-border accent-primary"
//                   />
//                   Remember me
//                 </label>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     setError("Password recovery will be implemented later.")
//                   }
//                   className="text-sm font-medium text-primary hover:underline"
//                 >
//                   Forgot password?
//                 </button>
//               </div>

//               {error && (
//                 <p
//                   role="alert"
//                   className="rounded-lg bg-red-500/10 px-3 py-2.5 text-sm text-red-500"
//                 >
//                   {error}
//                 </p>
//               )}

//               <button
//                 type="submit"
//                 className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
//               >
//                 Sign In
//               </button>
//             </form>

//             <p className="mt-8 text-center text-xs text-muted-foreground">
//               Secure access to your product management workspace.
//             </p>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiEye, FiEyeOff, FiCpu } from "react-icons/fi";

import { useAuth } from "../../context/authContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated, isLoading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setIsSubmitting(true);

      await login({
        email: email.trim(),
        password,
      });

      navigate("/dashboard", { replace: true });
    } catch (error: unknown) {
      const message =
        error && typeof error === "object" && "response" in error
          ? (
              error as {
                response?: {
                  data?: { message?: string };
                };
              }
            ).response?.data?.message
          : undefined;

      setError(message || "Unable to sign in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Redirect users who already have an authenticated session.
  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">
          Checking authentication...
        </p>
      </main>
    );
  }

  if (isAuthenticated) {
    return <>{navigate("/dashboard", { replace: true })}</>;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between bg-primary p-10 text-white lg:flex">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl">
              <FiCpu />
            </div>
            <span className="text-xl font-bold">AI Product Assistant</span>
          </div>

          <div className="max-w-sm">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-white/70">
              Smarter product management
            </p>
            <h1 className="text-4xl font-bold leading-tight">
              Create better product content with AI.
            </h1>
            <p className="mt-5 leading-7 text-white/75">
              Generate SEO-friendly descriptions, manage your product content,
              and streamline your e-commerce workflow from one workspace.
            </p>
          </div>

          <p className="text-sm text-white/60">
            AI Product Assistant · Admin Workspace
          </p>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                <FiCpu />
              </div>
              <h1 className="text-xl font-bold text-foreground">
                AI Product Assistant
              </h1>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                Welcome back
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Sign in to access your admin dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-foreground"
                >
                  Email address
                </label>

                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="admin@example.com"
                    className="w-full rounded-lg border border-border bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-foreground"
                >
                  Password
                </label>

                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-border bg-background py-3 pl-10 pr-11 text-sm text-foreground outline-none transition focus:border-primary"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    className="h-4 w-4 rounded border-border accent-primary"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setError("Password recovery will be implemented later.")
                  }
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-500/10 px-3 py-2.5 text-sm text-red-500"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p className="mt-8 text-center text-xs text-muted-foreground">
              Secure access to your product management workspace.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
