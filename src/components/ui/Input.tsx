
"use client";

import { useState } from "react";
import type {
  ComponentPropsWithoutRef,
  HTMLInputTypeAttribute,
} from "react";
import { Eye, EyeOff } from "lucide-react";

type InputProps = {
  id: string;
  label: string;
  error?: string;
  type?: HTMLInputTypeAttribute;
  className?: string;
} & Omit<
  ComponentPropsWithoutRef<"input">,
  "id" | "type" | "className"
>;

export default function Input({
  id,
  label,
  type = "text",
  placeholder,
  error,
  className = "",
  ...inputProps
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password" && showPassword ? "text" : type;

  const errorId = `${id}-error`;

  return (
    <div className="w-full space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-gray-700"
      >
        {label}
      </label>

      <div className="relative">
        <input
          {...inputProps}
          id={id}
          type={inputType}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-all
            ${
              error
                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            }
            ${className}`}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
          >
            {showPassword ? (
              <EyeOff size={19} />
            ) : (
              <Eye size={19} />
            )}
          </button>
        )}
      </div>

      {error && (
        <p id={errorId} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
