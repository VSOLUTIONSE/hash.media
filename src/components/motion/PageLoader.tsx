import { useLayoutEffect, useRef, useState } from "react";
import { gsap, EASE, prefersReduced } from "@/lib/motion";

const KEY = "hm-loader-seen";

/* 1. Loader: hash scales in, then splits like a curtain (once per session) */
const PageLoader = () => {
  const [show] = useState(() => typeof window !== "undefined" && !sessionStorage.getItem(KEY) && !prefersReduced());
  const [done, setDone] = useState(!show);
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!show || !ref.current) return;
    sessionStorage.setItem(KEY, "1");
    const q = gsap.utils.selector(ref.current);
    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.fromTo(q(".loader-hash"), { scale: 0.4, opacity: 0, rotate: -12 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.6, ease: EASE })
      .to(q(".loader-hash"), { opacity: 0, scale: 1.15, duration: 0.3, ease: "power2.in" }, 0.75)
      .to(q(".loader-top"), { yPercent: -100, duration: 0.7, ease: "expo.inOut" }, 0.85)
      .to(q(".loader-bottom"), { yPercent: 100, duration: 0.7, ease: "expo.inOut" }, 0.85);
    return () => { tl.kill(); };
  }, [show]);

  if (done) return null;
  return (
    <div ref={ref} className="fixed inset-0 z-[200]" aria-hidden="true">
      <div className="loader-top absolute inset-x-0 top-0 h-1/2 bg-background" />
      <div className="loader-bottom absolute inset-x-0 bottom-0 h-1/2 bg-background" />
      <div className="loader-hash absolute inset-0 grid place-items-center">
        <span className="display-type text-spectrum text-[8rem] leading-none">#</span>
      </div>
    </div>
  );
};

export default PageLoader;
