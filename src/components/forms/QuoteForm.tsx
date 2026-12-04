import { useState, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { quoteGoals } from "@/data/brand";

interface QuoteFormProps {
  variant?: "card" | "band";
  className?: string;
}

interface SubmitContactResponse {
  success?: boolean;
  error?: string;
  errors?: Record<string, string>;
}

const initial = { name: "", email: "", phone: "", goal: quoteGoals[2], website: "" };

const QuoteForm = ({ variant = "card", className = "" }: QuoteFormProps) => {
  const { toast } = useToast();
  const reduce = useReducedMotion();
  const uid = useId();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof typeof initial, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    const message = [
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      `Goal: ${form.goal}`,
      "Requested via the homepage free-quote form.",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const { data, error } = await supabase.functions.invoke<SubmitContactResponse>("submit-contact", {
        body: {
          name: form.name.trim(),
          email: form.email.trim(),
          subject: "Free quote request",
          message,
          website: form.website,
        },
      });

      if (error) throw error;
      if (data?.errors) {
        setErrors(data.errors);
        toast({ title: "Please check the form", variant: "destructive" });
        return;
      }
      if (data?.error) {
        toast({ title: "Message not sent", description: data.error, variant: "destructive" });
        return;
      }

      setSubmitted(true);
      toast({ title: "Request received", description: "We'll reply within one business day." });
    } catch {
      toast({
        title: "Message not sent",
        description: "Please try again, or email hello@hashmedia.agency.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const isBand = variant === "band";

  if (submitted) {
    return (
      <div className={`${className} flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-12 text-center shadow-xl`}>
        <motion.div
          initial={reduce ? false : { scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid h-14 w-14 place-items-center rounded-full bg-[#0B1E4D]/8"
        >
          <CheckCircle className="h-7 w-7 text-[#0B1E4D]" />
        </motion.div>
        <h3 className="mt-5 text-2xl font-semibold text-[#0B1E4D]">You're on the list</h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5B6478]">
          Thanks, {form.name.split(" ")[0] || "there"}. We'll be in touch within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm(initial);
          }}
          className="mt-6 text-sm font-semibold text-[#0B1E4D] underline underline-offset-4"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      autoComplete="off"
      className={`${className} ${isBand ? "p-1" : ""}`}
      aria-label="Free quote request"
    >
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update("website", event.target.value)} />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5B6478]">
            Name
          </label>
          <input id={`${uid}-name`} className="hm-input" placeholder="Your name" value={form.name} onChange={(event) => update("name", event.target.value)} maxLength={200} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5B6478]">
            Email
          </label>
          <input id={`${uid}-email`} type="email" className="hm-input" placeholder="you@company.com" value={form.email} onChange={(event) => update("email", event.target.value)} maxLength={254} />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5B6478]">
            Phone
          </label>
          <input id={`${uid}-phone`} type="tel" className="hm-input" placeholder="04xx xxx xxx" value={form.phone} onChange={(event) => update("phone", event.target.value)} maxLength={40} />
        </div>
        <div>
          <label htmlFor={`${uid}-goal`} className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5B6478]">
            Goal
          </label>
          <select id={`${uid}-goal`} className="hm-input appearance-none" value={form.goal} onChange={(event) => update("goal", event.target.value)}>
            {quoteGoals.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0B1E4D] text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0A0E28] hover:shadow-[0_16px_30px_-14px_rgba(10,14,40,0.7)] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          "Get a free quote"
        )}
      </button>
      <p className="mt-3 text-center text-[11px] text-[#7A8296]">No obligation. We reply within one business day.</p>
    </form>
  );
};

export default QuoteForm;
