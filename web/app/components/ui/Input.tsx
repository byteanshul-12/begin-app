import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = "", error, ...props },
  ref,
) {
  return (
    <div className="w-full">
      <input
        ref={ref}
        className={[
          "w-full h-11 px-4 rounded-[8px] bg-white text-ink placeholder:text-secondary/60",
          "text-[15px] border transition-colors duration-[200ms]",
          error ? "border-ink" : "border-line focus:border-ink",
          "focus:outline-none",
          className,
        ].join(" ")}
        aria-invalid={error ? "true" : undefined}
        {...props}
      />
      {error ? (
        <p className="mt-1.5 text-[13px] font-medium text-ink" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
});
