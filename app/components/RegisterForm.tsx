"use client";

import Link from "next/link";
import { plainToInstance } from "class-transformer";
import { validateSync } from "class-validator";
import { useForm } from "react-hook-form";
import { RegisterDto, RegisterValues } from "@/app/dtos/auth.dto";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      contactNumber: "",
      vehiclePlate: "",
    },
  });

  const onSubmit = (data: RegisterValues) => {
    const instance = plainToInstance(RegisterDto, data);
    const validationErrors = validateSync(instance as object, {
      stopAtFirstError: true,
    });

    if (validationErrors.length > 0) {
      for (const err of validationErrors) {
        if (err.constraints) {
          const message = Object.values(err.constraints)[0];
          setError(err.property as keyof RegisterValues, {
            type: "manual",
            message,
          });
        }
      }
      return;
    }

    alert("Ready to send to backend");
    console.log("Register payload:", data);
  };

  return (
    <main className="w-full bg-white flex-1">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-6 pb-12">
        {/* Top Dark Teal Banner */}
        <section className="rounded-xl bg-[#062937] text-white px-7 py-9 sm:px-12 sm:py-11 lg:pr-[47%]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2699d6] mb-3">
            REGISTER HERE
          </p>
          <h1 className="font-serif text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-tight">
            Park with ease, not by
            <br />
            chance, with<span className="text-[#2699d6]">ParkEase</span> Hubs
          </h1>
          <p className="mt-4 text-xs text-slate-300 max-w-md leading-relaxed">
            Create an account and we&apos;ll get your parking slot reserved in real time.
          </p>
          <div className="mt-6">
            <Link
              href="/login"
              className="inline-block rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#062937] hover:bg-slate-100 transition"
            >
              Find a hub
            </Link>
          </div>
        </section>

        {/* Bottom Left Photo + Right Overlapping Form Card */}
        <div className="mt-6 lg:mt-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 lg:pt-6">
            <div className="overflow-hidden rounded-xl bg-slate-100 shadow-sm">
              <img
                src={encodeURI("/images/register page image.jpg")}
                alt="ParkEase hub parking view"
                className="h-52 sm:h-[245px] w-full object-cover"
              />
            </div>
          </div>

          <section className="lg:col-span-5 lg:-mt-48 relative z-10 rounded-xl bg-white p-7 sm:p-8 shadow-[0_12px_35px_rgba(6,41,55,0.12)] border border-slate-100">
            <h2 className="text-center text-lg font-bold text-[#062937]">
              Create Your Account
            </h2>
            <p className="text-center text-[11px] text-slate-400 mt-1 mb-5">
              Enter your details to reserve active slots
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-2.5"
            >
              <div>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Full name"
                    {...register("fullName")}
                    className="w-full rounded bg-[#f1f4f7] pl-3.5 pr-9 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#062937]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-slate-400"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20a8 8 0 0 1 16 0" />
                  </svg>
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-[11px] text-rose-600">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <div className="relative flex items-center">
                  <input
                    type="email"
                    placeholder="Email address"
                    {...register("email")}
                    className="w-full rounded bg-[#f1f4f7] pl-3.5 pr-9 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#062937]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-slate-400"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </div>
                {errors.email && (
                  <p className="mt-1 text-[11px] text-rose-600">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <div className="relative flex items-center">
                  <input
                    type="password"
                    placeholder="Password"
                    {...register("password")}
                    className="w-full rounded bg-[#f1f4f7] pl-3.5 pr-9 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#062937]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-slate-400"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                </div>
                {errors.password && (
                  <p className="mt-1 text-[11px] text-rose-600">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <div className="relative flex items-center">
                  <input
                    type="tel"
                    placeholder="Contact number"
                    {...register("contactNumber")}
                    className="w-full rounded bg-[#f1f4f7] pl-3.5 pr-9 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#062937]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-slate-400"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                {errors.contactNumber && (
                  <p className="mt-1 text-[11px] text-rose-600">
                    {errors.contactNumber.message}
                  </p>
                )}
              </div>

              <div>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Vehicle Plate number"
                    {...register("vehiclePlate")}
                    className="w-full rounded bg-[#f1f4f7] pl-3.5 pr-9 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#062937]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-slate-400"
                  >
                    <path d="M5 17h14v-5l-2-5H7L5 12v5Z" />
                    <circle cx="7.5" cy="17" r="1.5" />
                    <circle cx="16.5" cy="17" r="1.5" />
                  </svg>
                </div>
                {errors.vehiclePlate && (
                  <p className="mt-1 text-[11px] text-rose-600">
                    {errors.vehiclePlate.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2.5 w-full rounded bg-[#062937] hover:bg-[#0b3b4e] py-2.5 text-xs font-semibold text-white transition cursor-pointer"
              >
                Register Account
              </button>
            </form>

            <p className="mt-4 text-center text-[10px] text-slate-400">
              By creating an account, you agree to ParkEase Terms of Service.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
