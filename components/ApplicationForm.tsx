"use client";

import { Button, Description, FieldError, Form, Input, Label, Spinner, TextArea, TextField } from "@heroui/react";
import { unstable_rethrow } from "next/navigation";
import { useActionState, useState } from "react";
import { apply } from "@/app/careers/actions";
import {
  applicationFields,
  emailPattern,
  emptyApplication,
  parseApplication,
  resumeAccept,
  resumeError,
  sendError,
  type ApplyState,
} from "@/lib/application";
import { type } from "@/lib/site";

const initialState: ApplyState = { status: "editing", values: emptyApplication };

const fieldText = "text-base sm:text-base";

const fields = applicationFields.map((field, index) => {
  const question = applicationFields.slice(0, index + 1).filter(({ kind }) => kind === "textarea").length;
  return { ...field, prefix: field.kind === "textarea" ? `${question}. ` : "" };
});

const emailError = (value: string) => (value && !emailPattern.test(value) ? "Enter a valid email address." : null);

export default function ApplicationForm() {
  const [resume, setResume] = useState<File | null>(null);

  async function send(previous: ApplyState, form: FormData): Promise<ApplyState> {
    // React empties the file input after every send, so a second send takes the file from state.
    if (resume) form.set("resume", resume);
    const { values } = parseApplication(form);
    const error = resume && resumeError(resume);
    if (error) return { status: "editing", values, error };
    try {
      return await apply(previous, form);
    } catch (cause) {
      unstable_rethrow(cause);
      console.error("The application did not reach the server.", cause);
      return { status: "editing", values, error: sendError };
    }
  }

  // The prerendered page keeps the server action, so the form also works before its scripts load.
  const [state, action, pending] = useActionState(typeof window === "undefined" ? apply : send, initialState);

  if (state.status === "sent") {
    return (
      <div role="status">
        <p className="text-2xl font-semibold">Thanks. We got your application.</p>
        <p className="mt-2 text-slate">We’ll reply by email.</p>
      </div>
    );
  }

  return (
    <Form action={action}>
      {fields.map(({ name, label, hint, kind, max, rows, autoComplete, prefix }) => (
        <TextField
          key={name}
          name={name}
          type={kind === "email" ? "email" : "text"}
          isRequired
          fullWidth
          defaultValue={state.values[name]}
          validate={kind === "email" ? emailError : undefined}
          className="relative gap-1.5 pb-6"
        >
          <Label className="font-medium text-ink after:content-none">
            {prefix}
            {label}
          </Label>
          {hint && <Description className={`${type.caption} block leading-snug text-slate`}>{hint}</Description>}
          {kind === "textarea" ? (
            <TextArea rows={rows ?? 3} maxLength={max} className={`${fieldText} resize-y py-2.5`} />
          ) : (
            <Input maxLength={max} autoComplete={autoComplete} className={`${fieldText} h-11`} />
          )}
          {/* Absolute so the error clearing on blur does not shift the button out from under the pointer. */}
          <FieldError className={`${type.caption} absolute inset-x-0 bottom-1.5 h-3.5 px-0 leading-[14px] data-visible:h-3.5 text-error`}>
            {({ validationDetails }) =>
              validationDetails.valueMissing ? "This field is required." : "Enter a valid email address."
            }
          </FieldError>
        </TextField>
      ))}
      <div className="flex w-full flex-col gap-1.5 pb-6">
        <span id="apply-resume-label" className="text-sm font-medium text-ink">Resume (optional)</span>
        <span className={`${type.caption} leading-snug text-slate`}>PDF or Word, up to 4 MB.</span>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <label
            className={`inline-flex h-10 cursor-pointer items-center rounded-[4px] bg-tint-strong px-4 text-[15px] font-medium text-ink hover:bg-tint-hover has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus`}
          >
            Upload resume
            <input
              type="file"
              name="resume"
              accept={resumeAccept}
              aria-labelledby="apply-resume-label"
              className="sr-only"
              onChange={(event) => setResume(event.currentTarget.files?.[0] ?? null)}
            />
          </label>
          <span className="text-sm text-slate" aria-live="polite">{resume?.name ?? "No file chosen"}</span>
        </div>
      </div>
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="apply-website">Website</label>
        <input id="apply-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error && (
        <p role="alert" className="mb-3 text-sm font-medium text-error">
          {state.error}
        </p>
      )}
      <Button
        type="submit"
        isPending={pending}
        className="mt-2 h-10 data-[pressed=true]:bg-deep rounded-[4px] px-5 text-base md:h-10"
      >
        {({ isPending }) => (
          <>
            {isPending && <Spinner color="current" size="sm" />}
            {isPending ? "Sending…" : "Submit application"}
          </>
        )}
      </Button>
    </Form>
  );
}
