"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, Smile, Trophy } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { submitSupportInquiry } from "@/app/(site)/support/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  SUPPORT_CONTENT,
  SUPPORT_FORM_SCHEMA,
  SUPPORT_GUIDE,
  type SupportFormValues,
  type SupportType,
} from "@/lib/support";

type PageSupportContentProps = {
  title: string;
  type: SupportType;
};

export default function PageSupportContent({
  title,
  type,
}: PageSupportContentProps) {
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<SupportFormValues>({
    resolver: zodResolver(SUPPORT_FORM_SCHEMA),
    defaultValues: {
      email: "",
      title: "",
      site: "",
      content: "",
      privacy: false,
    },
  });

  async function submitSupportForm(values: SupportFormValues) {
    const result = await submitSupportInquiry(type, values);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    reset();
    toast.success("문의가 접수되었습니다.");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
      <div className="grid items-start gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="rounded-xl border bg-muted/20 p-6 sm:p-8">
          <h3 className="flex items-center gap-2 border-b pb-4 font-cafe24 text-lg font-bold">
            <Trophy aria-hidden="true" className="mt-0.5 size-5" />
            작성 가이드
          </h3>
          <p className="mt-6 text-sm leading-6 text-muted-foreground sm:text-[15px]">
            {SUPPORT_CONTENT.guideDescription}
          </p>
          <ul className="mt-8 space-y-5">
            {SUPPORT_GUIDE.map((guide) => (
              <li
                key={guide}
                className="flex gap-2 text-sm leading-6 text-muted-foreground sm:text-[15px]"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-emerald-600"
                />
                {guide}
              </li>
            ))}
          </ul>
          <div className="mt-10 pt-8">
            <h3 className="flex items-center gap-2 border-b pb-4 font-cafe24 text-lg font-bold">
              <Smile aria-hidden="true" className="mt-0.5 size-5" />
              {SUPPORT_CONTENT.processTitle}
            </h3>
            <p className="mt-6 text-sm leading-6 text-muted-foreground sm:text-[15px]">
              {SUPPORT_CONTENT.processDescription}
            </p>
          </div>
        </aside>

        <form
          className="rounded-xl border p-6 sm:p-10"
          noValidate
          onSubmit={handleSubmit(submitSupportForm)}
        >
          <h3 className="font-cafe24 text-2xl font-bold sm:text-3xl">
            {title}
          </h3>
          <p className="mt-4 border-b pb-8 text-sm leading-7 text-muted-foreground sm:text-[15px]">
            {SUPPORT_CONTENT.formDescription}
          </p>

          <div className="mt-10 space-y-7">
            {SUPPORT_CONTENT.fields.map((field) => (
              <div key={field.id} className="space-y-3">
                <Label htmlFor={field.id}>
                  {field.label}{" "}
                  {field.required && (
                    <span className="text-emerald-600">*</span>
                  )}
                </Label>
                <Input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  aria-invalid={errors[field.name] ? true : undefined}
                  className="h-12"
                  {...register(field.name)}
                />
                {errors[field.name]?.message && (
                  <p className="text-sm text-destructive">
                    {errors[field.name]?.message}
                  </p>
                )}
              </div>
            ))}
            <div className="space-y-3">
              <Label htmlFor={SUPPORT_CONTENT.contentField.id}>
                {SUPPORT_CONTENT.contentField.label}{" "}
                <span className="text-emerald-600">*</span>
              </Label>
              <Textarea
                id={SUPPORT_CONTENT.contentField.id}
                placeholder={SUPPORT_CONTENT.contentField.placeholder}
                aria-invalid={errors.content ? true : undefined}
                className="min-h-72 resize-y"
                {...register(SUPPORT_CONTENT.contentField.name)}
              />
              {errors.content?.message && (
                <p className="text-sm text-destructive">
                  {errors.content.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
              <Controller
                name="privacy"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    id="support-privacy"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    aria-invalid={errors.privacy ? true : undefined}
                  />
                )}
              />
              <div>
                <Label
                  htmlFor="support-privacy"
                  className="flex flex-wrap gap-x-1 leading-5"
                >
                  <span>
                    <strong className="text-emerald-600">
                      {SUPPORT_CONTENT.requiredLabel}
                    </strong>{" "}
                    {SUPPORT_CONTENT.privacyLabel}
                  </span>
                  <Link
                    href="/privacy"
                    className="text-emerald-600 underline underline-offset-4"
                  >
                    {SUPPORT_CONTENT.privacyLinkLabel}
                  </Link>
                </Label>
                {errors.privacy?.message && (
                  <p className="mt-1 text-sm text-destructive">
                    {errors.privacy.message}
                  </p>
                )}
              </div>
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="self-end bg-emerald-500 text-white hover:bg-emerald-600 focus-visible:ring-emerald-500/50"
            >
              {SUPPORT_CONTENT.submitLabel}
              <Send aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
