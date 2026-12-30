"use client";

import Link from "next/link";
import { plainToInstance } from "class-transformer";
import { validateSync } from "class-validator";
import { useForm } from "react-hook-form";
import { LoginDto, LoginValues } from "@/app/dtos/auth.dto";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginValues) => {
    const instance = plainToInstance(LoginDto, data);
    const validationErrors = validateSync(instance as object, {
      stopAtFirstError: true,
    });

    if (validationErrors.length > 0) {
      for (const err of validationErrors) {
        if (err.constraints) {
          const message = Object.values(err.constraints)[0];
          setError(err.property as keyof LoginValues, {
            type: "manual",
            message,
          });
        }
      }
      return;
    }

    alert("Ready to send to backend");
    console.log("Login payload:", data);
  };

  return (
    <main className="flex-1 mx-auto w-full max-w-[1140px] px-4 sm:px-6 pt-5 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 overflow-hidden rounded-2xl bg-[#041d26] shadow-lg">
          <img
            src={encodeURI("/images/login page image.png")}
            alt="ParkEase outdoor parking lot"
            className="h-[360px] sm:h-[520px] w-full object-cover"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-2xl bg-[#05232f] border border-white/10 p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between text-xs mb-6">
              <span className="text-[#94a3b8] font-medium">ParkEase</span>
              <Link
                href="/register"
                className="text-[#2394d1] hover:underline font-medium"
              >
                Sign Up
              </Link>
            </div>

            <div className="flex items-center justify-between mb-6">
              <h1 className="text-[28px] leading-8 font-bold text-white tracking-tight">
                Login
              </h1>
              <button
                type="button"
                onClick={() => alert("Ready to send to backend")}
                className="rounded-md bg-[#134051] hover:bg-[#184f64] px-3.5 py-1.5 text-xs font-medium text-[#cbd5e1] border border-white/10 transition cursor-pointer"
              >
                Google
              </button>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-3.5"
            >
              <div>
                <div className="relative flex items-center">
                  <input
                    type="email"
                    placeholder="email address"
                    {...register("email")}
                    className="w-full rounded-full bg-[#134051] border border-white/10 pl-5 pr-11 py-3 text-xs text-white placeholder-[#7c939e] focus:outline-none focus:border-[#2394d1]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="pointer-events-none absolute right-4 h-3.5 w-3.5 text-[#9fb5bf]"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </div>
                {errors.email && (
                  <p className="mt-1 pl-4 text-[11px] text-[#f87171]">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <div className="relative flex items-center">
                  <input
                    type="password"
                    placeholder="password"
                    {...register("password")}
                    className="w-full rounded-full bg-[#134051] border border-white/10 pl-5 pr-11 py-3 text-xs text-white placeholder-[#7c939e] focus:outline-none focus:border-[#2394d1]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="pointer-events-none absolute right-4 h-3.5 w-3.5 text-[#9fb5bf]"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                </div>
                {errors.password && (
                  <p className="mt-1 pl-4 text-[11px] text-[#f87171]">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex items-end justify-between gap-4">
                <p className="text-[11px] leading-[1.45] text-[#94a3b8] max-w-[235px]">
                  *For registered ParkEase members only. Ensure active GPS &amp;
                  slot reservation timing. In case of access issues contact our
                  hotline.*
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="shrink-0 rounded-full bg-[#2699d6] hover:bg-[#1e88c2] px-5 py-2 text-xs font-semibold text-white transition cursor-pointer"
                >
                  Get Started
                </button>
              </div>
            </form>

            <p className="mt-6 text-center text-xs text-[#2394d1] font-medium">
              Please Park Responsibly !
            </p>
          </div>

          <Link
            href="/register"
            className="rounded-2xl bg-[#041e28] hover:bg-[#062531] border border-white/10 px-6 py-4 flex items-end justify-between transition"
          >
            <div>
              <p className="text-sm font-bold text-white leading-5">New In</p>
              <p className="text-xs text-[#94a3b8] mt-0.5 leading-4">
                ParkEase Hub
              </p>
            </div>
            <span className="text-xs font-semibold text-[#2394d1]">
              Discover
            </span>
          </Link>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Link
          href="/"
          className="text-xs font-medium text-[#cbd5e1] hover:text-white transition"
        >
          &lt;- Back to Home
        </Link>
      </div>
    </main>
  );
}
