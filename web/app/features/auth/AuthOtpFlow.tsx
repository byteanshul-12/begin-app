import { useEffect, useState } from "react";
import { useFetcher } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  sendOtpSchema,
  type OtpPurpose,
  type SendOtpInput,
} from "@shared";
import { Button, Input } from "~/components/ui";
import { OtpInput } from "./OtpInput";

interface ActionResult {
  intent?: "send-otp" | "verify-otp";
  success: boolean;
  message?: string;
  email?: string;
}

interface AuthOtpFlowProps {
  purpose: OtpPurpose;
  heading: string;
  subtext: string;
  submitLabel: string;
  loadingLabel: string;
}

export function AuthOtpFlow({
  purpose,
  heading,
  subtext,
  submitLabel,
  loadingLabel,
}: AuthOtpFlowProps) {
  const sendFetcher = useFetcher<ActionResult>();
  const verifyFetcher = useFetcher<ActionResult>();

  const [step, setStep] = useState<"email" | "otp">("email");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [cooldown, setCooldown] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SendOtpInput>({
    resolver: zodResolver(sendOtpSchema),
    defaultValues: { email: "", purpose },
  });

  useEffect(() => {
    if (sendFetcher.state === "idle" && sendFetcher.data?.success) {
      setStep("otp");
      setCooldown(60);
      setOtp("");
      setOtpError(undefined);
    }
  }, [sendFetcher.state, sendFetcher.data]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const isSending = sendFetcher.state !== "idle";
  const isVerifying = verifyFetcher.state !== "idle";

  const onEmailSubmit = (values: SendOtpInput) => {
    if (isSending) return;
    setSubmittedEmail(values.email);
    sendFetcher.submit(
      { intent: "send-otp", email: values.email, purpose },
      { method: "post" },
    );
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isVerifying) return;
    if (!/^\d{6}$/.test(otp.trim())) {
      setOtpError("Enter the 6-digit code.");
      return;
    }
    setOtpError(undefined);
    verifyFetcher.submit(
      {
        intent: "verify-otp",
        email: submittedEmail,
        otp: otp.trim(),
        purpose,
      },
      { method: "post" },
    );
  };

  const handleResend = () => {
    if (isSending || cooldown > 0 || !submittedEmail) return;
    sendFetcher.submit(
      { intent: "send-otp", email: submittedEmail, purpose },
      { method: "post" },
    );
  };

  if (step === "otp") {
    const serverError =
      verifyFetcher.data && !verifyFetcher.data.success
        ? verifyFetcher.data.message
        : sendFetcher.data && !sendFetcher.data.success
          ? sendFetcher.data.message
          : undefined;

    return (
      <div>
        <h1 className="type-section text-[32px] leading-[38px] text-ink text-center">
          Check your email
        </h1>
        <p className="mt-2 text-[14px] text-secondary text-center">
          We sent a 6-digit code to{" "}
          <span className="font-medium text-ink">{submittedEmail}</span>.
        </p>

        <form onSubmit={handleVerifySubmit} noValidate className="mt-7 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] font-medium text-ink">
                Verification code
              </span>
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setOtp("");
                  setOtpError(undefined);
                }}
                className="text-[12px] text-secondary hover:text-ink underline cursor-pointer"
              >
                Change email
              </button>
            </div>

            <OtpInput
              value={otp}
              onChange={(next) => {
                setOtp(next);
                if (otpError) setOtpError(undefined);
              }}
              disabled={isVerifying}
              error={otpError}
            />
          </div>

          {serverError ? (
            <p
              role="alert"
              className="rounded-[8px] border border-tomato bg-paper px-3.5 py-2.5 text-[13px] font-medium text-ink"
            >
              {serverError}
            </p>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isVerifying}
            className="w-full"
          >
            {isVerifying ? "Verifying..." : "Verify code"}
          </Button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            disabled={cooldown > 0 || isSending}
            onClick={handleResend}
            className="text-[13px] font-medium text-secondary hover:text-ink disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSending
              ? "Sending..."
              : cooldown > 0
                ? `Resend code in ${cooldown}s`
                : "Resend code"}
          </button>
        </div>
      </div>
    );
  }

  const emailServerError =
    sendFetcher.data && !sendFetcher.data.success
      ? sendFetcher.data.message
      : undefined;

  return (
    <div>
      <h1 className="type-section text-[32px] leading-[38px] text-ink text-center">
        {heading}
      </h1>
      <p className="mt-2 text-[14px] text-secondary text-center">{subtext}</p>

      <form
        onSubmit={handleSubmit(onEmailSubmit)}
        noValidate
        className="mt-7 space-y-4"
      >
        <input type="hidden" {...register("purpose")} />
        <div>
          <label
            htmlFor={`auth-email-${purpose.toLowerCase()}`}
            className="block text-[13px] font-medium text-ink mb-1.5"
          >
            Email
          </label>
          <Input
            id={`auth-email-${purpose.toLowerCase()}`}
            type="email"
            autoComplete="email"
            placeholder="name@college.edu"
            disabled={isSending}
            error={errors.email?.message}
            {...register("email")}
          />
        </div>

        {emailServerError ? (
          <p
            role="alert"
            className="rounded-[8px] border border-tomato bg-paper px-3.5 py-2.5 text-[13px] font-medium text-ink"
          >
            {emailServerError}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSending}
          className="w-full"
        >
          {isSending ? loadingLabel : submitLabel}
        </Button>
      </form>

      <p className="mt-4 text-[12px] text-secondary text-center">
        You decide what others can see on your profile.
      </p>
    </div>
  );
}
