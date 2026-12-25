"use client";

import { type Ref, useEffect, useImperativeHandle, useRef } from "react";

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window { turnstile?: TurnstileApi }
}

export type TurnstileHandle = { token: () => string; reset: () => void };
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Optional Cloudflare Turnstile check. Loaded only when a site key is configured. */
export function Turnstile({ siteKey, ref }: { siteKey: string; ref: Ref<TurnstileHandle> }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef("");
  const token = useRef("");

  useImperativeHandle(ref, () => ({
    token: () => token.current,
    reset: () => {
      token.current = "";
      if (widget.current) window.turnstile?.reset(widget.current);
    },
  }));

  useEffect(() => {
    const clear = () => { token.current = ""; };
    const render = () => {
      if (!box.current || widget.current || !window.turnstile) return;
      widget.current = window.turnstile.render(box.current, {
        sitekey: siteKey,
        theme: "dark",
        size: "flexible",
        callback: (value: string) => { token.current = value; },
        "expired-callback": clear,
        "error-callback": clear,
      });
    };
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (window.turnstile) render();
    else {
      if (!script) {
        script = document.createElement("script");
        script.src = SRC;
        script.async = true;
        document.head.append(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      script?.removeEventListener("load", render);
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = "";
    };
  }, [siteKey]);

  return <div ref={box} />;
}
