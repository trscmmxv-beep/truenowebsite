import { useRef } from "react";

// Quiet spam protection for the forms, checked again in worker/guard.ts.
// Programs fill in every box and send at once; people do neither.
export function useFormGuard() {
  const opened = useRef<number | null>(null);
  const trap = useRef<HTMLInputElement>(null);

  return {
    /** Put inside the <form>. People never see it, and screen readers skip it. */
    field: (
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <input ref={trap} type="text" name="fax_number" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
    ),
    /** Call when somebody starts to use the form. */
    start: () => {
      opened.current ??= Date.now();
    },
    values: () => ({
      trap: trap.current?.value ?? "",
      seconds: opened.current ? Math.round((Date.now() - opened.current) / 1000) : 0,
    }),
  };
}
