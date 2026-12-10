


import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

// 1. Registration validation schema
const registerSchema = z.object({
  fullName: z
    .string()
    .min(3, "Full name must contain at least 3 characters"),

  email: z
    .string()
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .regex(
      /^(?:(?:\+251)|0)?[79]\d{8}$/,
      "Enter a valid Ethiopian mobile number"
    ),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters"),

  confirmPassword: z
    .string()
    .min(1, "Please confirm your password"),

  acceptTerms: z
    .boolean()
    .refine((value) => value === true, {
      message: "You must accept the terms",
    }),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

// 2. Generate TypeScript type
type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {

  // 3. Initialize form
  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  // 4. Handle registration
  const onSubmit = (data: RegisterFormData) => {
    console.log("Registration Data:", data);
  };

  return (
    <AuthLayout
      title="Create Family Account"
      subtitle="Register to monitor your children's education."
    >

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >

        {/* Full Name */}
        <AuthInput
          label="Full Name"
          name="fullName"
          placeholder="Enter your full name"
          value={watch("fullName")}
          onChange={(value) =>
            setValue("fullName", value, { shouldValidate: true })
          }
          error={errors.fullName?.message}
        />

        {/* Email */}
        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="example@gmail.com"
          value={watch("email")}
          onChange={(value) =>
            setValue("email", value, { shouldValidate: true })
          }
          error={errors.email?.message}
        />

        {/* Phone */}
        <AuthInput
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="0912345678"
          value={watch("phone")}
          onChange={(value) =>
            setValue("phone", value, { shouldValidate: true })
          }
          error={errors.phone?.message}
        />

        {/* Password */}
        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Create a password"
          value={watch("password")}
          onChange={(value) =>
            setValue("password", value, { shouldValidate: true })
          }
          error={errors.password?.message}
        />

        {/* Confirm Password */}
        <AuthInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          value={watch("confirmPassword")}
          onChange={(value) =>
            setValue("confirmPassword", value, {
              shouldValidate: true,
            })
          }
          error={errors.confirmPassword?.message}
        />

        {/* Terms and Conditions */}
        <div>
          <label className="flex items-start gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              {...register("acceptTerms")}
              className="mt-1 h-4 w-4 accent-blue-700"
            />

            <span>
              I agree to the school's terms and conditions.
            </span>
          </label>

          {errors.acceptTerms && (
            <p className="mt-1 text-sm text-red-500">
              {errors.acceptTerms.message}
            </p>
          )}
        </div>

        {/* Register Button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800"
        >
          Create Family Account
        </button>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-blue-700 hover:underline"
          >
            Sign In
          </Link>
        </p>

      </form>

    </AuthLayout>
  );
}
