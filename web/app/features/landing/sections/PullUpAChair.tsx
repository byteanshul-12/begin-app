import { useEffect } from "react";
import { useFetcher } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  pullUpAChairSchema,
  type PullUpAChairInput,
  type PullUpAChairResponse,
} from "@shared";
import { PULL_UP_A_CHAIR_COPY } from "~/features/landing/copy";
import { Badge, Button, Input } from "~/components/ui";
import { useLandingStore } from "~/stores/landingStore";
import tableUrl from "~/assets/scenes/table.svg";
import chairUrl from "~/assets/places/chair.svg";
import youUrl from "~/assets/characters/you.svg";
import meeraUrl from "~/assets/characters/meera.svg";
import devUrl from "~/assets/characters/dev.svg";
import sanaUrl from "~/assets/characters/sana.svg";
import kabirUrl from "~/assets/characters/kabir.svg";
import farhanUrl from "~/assets/characters/farhan.svg";

export function PullUpAChair() {
  const chairRole = useLandingStore((s) => s.chairRole);
  const setChairRole = useLandingStore((s) => s.setChairRole);
  const fetcher = useFetcher<PullUpAChairResponse>();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<PullUpAChairInput>({
    resolver: zodResolver(pullUpAChairSchema),
    defaultValues: {
      email: "",
      role: chairRole,
    },
  });

  useEffect(() => {
    setValue("role", chairRole);
  }, [chairRole, setValue]);

  useEffect(() => {
    if (fetcher.data?.success) {
      reset({ email: "", role: chairRole });
    }
  }, [fetcher.data, reset, chairRole]);

  const onSubmit = (values: PullUpAChairInput) => {
    fetcher.submit(
      { email: values.email, role: values.role, intent: "pull-up-a-chair" },
      { method: "post" },
    );
  };

  const isSubmitting = fetcher.state !== "idle";

  return (
    <section id="pull-up-a-chair" className="bg-white pt-8 sm:pt-10 pb-4">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-[24px] bg-tomato p-6 sm:p-10 lg:p-12 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left form column */}
          <div className="lg:col-span-6">
            <h2 className="font-display font-semibold text-[40px] sm:text-[52px] leading-[1.04] tracking-[-0.03em] text-ink">
              {PULL_UP_A_CHAIR_COPY.heading}
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-ink/90 max-w-[440px]">
              {PULL_UP_A_CHAIR_COPY.lead}
            </p>

            <div className="mt-6">
              <div className="text-[12px] font-medium text-ink/85 mb-2.5">
                {PULL_UP_A_CHAIR_COPY.roleLabel}
              </div>
              <div
                className="flex flex-wrap items-center gap-2"
                role="radiogroup"
                aria-label={PULL_UP_A_CHAIR_COPY.roleLabel}
              >
                {PULL_UP_A_CHAIR_COPY.roles.map((role) => {
                  const selected = chairRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setChairRole(role.id)}
                      className={[
                        "h-9 px-4 rounded-[8px] text-[13px] font-medium cursor-pointer",
                        "transition-colors duration-[200ms]",
                        selected
                          ? "bg-ink text-white"
                          : "bg-white text-ink hover:bg-paper",
                      ].join(" ")}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-start gap-2.5 max-w-[460px]"
            >
              <input type="hidden" {...register("role")} />
              <div className="flex-1">
                <Input
                  type="email"
                  autoComplete="email"
                  placeholder={PULL_UP_A_CHAIR_COPY.emailPlaceholder}
                  aria-label="College email address"
                  error={errors.email?.message}
                  className="border-transparent"
                  {...register("email")}
                />
              </div>
              <Button
                type="submit"
                variant="on-tomato"
                size="md"
                disabled={isSubmitting}
                className="shrink-0"
              >
                {isSubmitting ? "Joining..." : PULL_UP_A_CHAIR_COPY.submitLabel}
              </Button>
            </form>

            {fetcher.data?.message ? (
              <p
                role="status"
                className="mt-3 rounded-[8px] bg-white/90 px-3.5 py-2 text-[13px] font-medium text-ink max-w-[460px]"
              >
                {fetcher.data.message}
              </p>
            ) : (
              <p className="mt-3 text-[12px] text-ink/85">
                {PULL_UP_A_CHAIR_COPY.footnote}
              </p>
            )}
          </div>

          {/* Right table illustration */}
          <div className="lg:col-span-6 flex items-end justify-center pt-4 lg:pt-0">
            <div className="relative w-full max-w-[490px] h-[250px] sm:h-[290px] select-none">
              {/* Characters around the table */}
              <img
                src={kabirUrl}
                alt=""
                aria-hidden="true"
                className="absolute left-[4%] bottom-[78px] h-[110px] sm:h-[126px] w-auto object-contain"
              />
              <img
                src={meeraUrl}
                alt=""
                aria-hidden="true"
                className="absolute left-[18%] bottom-[92px] h-[126px] sm:h-[144px] w-auto object-contain"
              />
              <img
                src={devUrl}
                alt=""
                aria-hidden="true"
                className="absolute left-[38%] bottom-[98px] h-[138px] sm:h-[156px] w-auto object-contain"
              />
              <img
                src={sanaUrl}
                alt=""
                aria-hidden="true"
                className="absolute left-[56%] bottom-[92px] h-[128px] sm:h-[146px] w-auto object-contain"
              />
              <img
                src={farhanUrl}
                alt=""
                aria-hidden="true"
                className="absolute left-[70%] bottom-[80px] h-[106px] sm:h-[120px] w-auto object-contain"
              />

              {/* Round table in foreground */}
              <img
                src={tableUrl}
                alt=""
                aria-hidden="true"
                className="absolute left-0 bottom-[16px] w-[78%] h-auto object-contain z-10"
              />

              {/* Empty chair + You + "Your seat" badge */}
              <div className="absolute right-[2%] bottom-[8px] w-[108px] sm:w-[124px] flex flex-col items-center z-20">
                <Badge variant="ink" className="mb-1 rounded-full px-3 py-1">
                  {PULL_UP_A_CHAIR_COPY.seatBadge}
                </Badge>
                <div className="relative w-full flex justify-center">
                  <img
                    src={chairUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-[82px] sm:w-[96px] h-auto object-contain"
                  />
                  <img
                    src={youUrl}
                    alt=""
                    aria-hidden="true"
                    className="absolute -top-6 left-1/2 -translate-x-1/2 h-[108px] sm:h-[124px] w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
