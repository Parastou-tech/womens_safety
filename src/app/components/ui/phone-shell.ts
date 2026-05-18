import * as React from "react";

export const PHONE_SHELL_ID = "phone-shell";

export function usePhoneShellEl(): HTMLElement | undefined {
  const [el, setEl] = React.useState<HTMLElement | undefined>(() =>
    typeof document === "undefined"
      ? undefined
      : document.getElementById(PHONE_SHELL_ID) ?? undefined,
  );

  React.useEffect(() => {
    if (el || typeof document === "undefined") return;
    const found = document.getElementById(PHONE_SHELL_ID);
    if (found) setEl(found);
  }, [el]);

  return el;
}
