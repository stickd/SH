"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { contactSchema, type ContactInput } from "@/lib/schemas/contact";
import { FormProgress } from "./FormProgress";

const options = {
  service: [
    "Heizung",
    "Wärmepumpe",
    "Bad & Sanitär",
    "Solar",
    "Klima",
    "Reparatur / Wartung",
    "Andere Anfrage",
  ],
  property: ["Einfamilienhaus", "Mehrfamilienhaus", "Wohnung", "Gewerbe", "Sonstiges"],
  projectStatus: [
    "Erste Beratung",
    "Konkrete Planung",
    "Modernisierung geplant",
    "Bestehendes Problem",
    "Termin noch offen",
  ],
} as const;
const stepFields: (keyof ContactInput)[][] = [
  ["service"],
  ["property"],
  ["projectStatus"],
  ["description"],
  ["firstName", "lastName", "email", "postalCode", "city", "privacyAccepted"],
];

export function ProjectInquiryForm() {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { companyWebsite: "", phone: "", privacyAccepted: undefined as unknown as true },
    mode: "onTouched",
  });
  const {
    register,
    trigger,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;
  const next = async () => {
    if (await trigger(stepFields[step])) setStep((value) => value + 1);
  };
  const submit = async (data: ContactInput) => {
    setServerError("");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result: { success: boolean; message?: string } = await response
      .json()
      .catch(() => ({ success: false }));
    if (result.success) setSent(true);
    else setServerError(result.message ?? "Die Anfrage konnte nicht gesendet werden.");
  };
  if (sent)
    return (
      <div className="rounded-[var(--radius-lg)] bg-[#d8e8e5] p-8" role="status" aria-live="polite">
        <h3 className="text-2xl font-semibold">Vielen Dank.</h3>
        <p className="mt-3 leading-7">Ihre Anfrage wurde erfolgreich übermittelt.</p>
      </div>
    );
  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="rounded-[var(--radius-lg)] border bg-[var(--background)] p-5 sm:p-8"
    >
      <FormProgress current={step + 1} total={5} />
      <p className="mt-4 text-sm font-semibold text-[var(--foreground-muted)]">
        Schritt {step + 1} von 5
      </p>
      {step === 0 && (
        <FormStep title="Worum geht es?" error={errors.service?.message}>
          <FieldSelect
            label="Leistung"
            options={options.service}
            registration={register("service")}
          />
        </FormStep>
      )}
      {step === 1 && (
        <FormStep title="Um welchen Objekttyp geht es?" error={errors.property?.message}>
          <FieldSelect
            label="Objekt"
            options={options.property}
            registration={register("property")}
          />
        </FormStep>
      )}
      {step === 2 && (
        <FormStep title="Wie ist der Stand Ihres Projekts?" error={errors.projectStatus?.message}>
          <FieldSelect
            label="Projektstatus"
            options={options.projectStatus}
            registration={register("projectStatus")}
          />
        </FormStep>
      )}
      {step === 3 && (
        <FormStep title="Beschreiben Sie kurz Ihr Vorhaben." error={errors.description?.message}>
          <label className="mt-5 block text-sm font-semibold">
            <Textarea
              aria-label="Beschreibung Ihres Vorhabens"
              placeholder="Zum Beispiel: Modernisierung einer bestehenden Heizungsanlage …"
              {...register("description")}
            />
          </label>
        </FormStep>
      )}
      {step === 4 && (
        <FormStep
          title="Wie können wir Sie erreichen?"
          error={
            errors.firstName?.message ??
            errors.lastName?.message ??
            errors.email?.message ??
            errors.postalCode?.message ??
            errors.city?.message ??
            errors.privacyAccepted?.message
          }
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FieldInput label="Vorname" registration={register("firstName")} />
            <FieldInput label="Nachname" registration={register("lastName")} />
            <FieldInput label="E-Mail" type="email" registration={register("email")} />
            <FieldInput label="Telefon (optional)" type="tel" registration={register("phone")} />
            <FieldInput
              label="Postleitzahl"
              inputMode="numeric"
              registration={register("postalCode")}
            />
            <FieldInput label="Ort" registration={register("city")} />
          </div>
          <label className="mt-6 flex gap-3 text-sm leading-6">
            <Checkbox {...register("privacyAccepted")} />
            <span>
              Ich habe die{" "}
              <Link href="/datenschutz" className="font-semibold text-[var(--primary)] underline">
                Datenschutzerklärung
              </Link>{" "}
              gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu.
            </span>
          </label>
          <input
            tabIndex={-1}
            autoComplete="off"
            className="sr-only"
            aria-hidden="true"
            {...register("companyWebsite")}
          />
        </FormStep>
      )}
      <div className="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((value) => value - 1)}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold"
          >
            <ArrowLeft size={16} />
            Zurück
          </button>
        ) : (
          <span />
        )}
        {step < 4 ? (
          <button
            type="button"
            onClick={next}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 text-sm font-bold text-white hover:bg-[var(--primary-hover)]"
          >
            Weiter
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            disabled={isSubmitting}
            type="submit"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 text-sm font-bold text-white disabled:opacity-60"
          >
            {isSubmitting ? "Wird gesendet …" : "Anfrage senden"}
            <Send size={16} />
          </button>
        )}
      </div>
      {serverError && (
        <p className="mt-5 text-sm font-semibold text-[#a93535]" role="alert">
          {serverError}
        </p>
      )}
    </form>
  );
}

function FormStep({
  title,
  error,
  children,
}: Readonly<{ title: string; error?: string; children: React.ReactNode }>) {
  return (
    <fieldset className="mt-7">
      <legend className="text-2xl font-semibold tracking-[-0.03em]">{title}</legend>
      <div className="mt-5">{children}</div>
      {error && (
        <p className="mt-3 text-sm font-semibold text-[#a93535]" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
function FieldSelect({
  label,
  options,
  registration,
}: Readonly<{
  label: string;
  options: readonly string[];
  registration: ReturnType<typeof useForm<ContactInput>>["register"] extends (
    name: never,
  ) => infer R
    ? R
    : never;
}>) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <Select className="mt-2" defaultValue="" {...registration}>
        <option value="" disabled>
          Bitte auswählen
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </Select>
    </label>
  );
}
function FieldInput({
  label,
  registration,
  ...props
}: Readonly<
  {
    label: string;
    registration: ReturnType<typeof useForm<ContactInput>>["register"] extends (
      name: never,
    ) => infer R
      ? R
      : never;
  } & React.ComponentProps<typeof Input>
>) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <Input className="mt-2" {...props} {...registration} />
    </label>
  );
}
