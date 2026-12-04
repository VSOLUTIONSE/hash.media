import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { FadeUp } from "@/components/ui/scroll-animation";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { brand, faqs, quoteGoals, services } from "@/data/brand";
import PageHero from "@/components/ui/PageHero";

interface SubmitContactResponse {
  success?: boolean;
  error?: string;
  errors?: Record<string, string>;
  remaining?: number;
}

const Contact = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const goal = searchParams.get("goal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (goal && quoteGoals.includes(goal)) {
      setFormData((previous) => ({ ...previous, subject: "Free quote request", message: `${goal}.\n\nPlease contact me to discuss a free strategy call.` }));
    }
  }, [goal]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke<SubmitContactResponse>("submit-contact", { body: { name: formData.name.trim(), email: formData.email.trim(), subject: formData.subject.trim(), message: formData.message.trim(), website: formData.website } });
      setIsSubmitting(false);
      if (error) {
        toast({ title: "Message not sent", description: "Please try again, or email us directly.", variant: "destructive" });
        return;
      }
      if (data?.errors) {
        setErrors(data.errors);
        toast({ title: "Please check the form", variant: "destructive" });
        return;
      }
      if (data?.error) {
        toast({ title: "Message not sent", description: data.error, variant: "destructive" });
        return;
      }
      setIsSubmitted(true);
      toast({ title: "Message sent!", description: "Thanks for contacting Hash Media." });
    } catch {
      setIsSubmitting(false);
      toast({ title: "Message not sent", description: "Please try again, or email us directly.", variant: "destructive" });
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: brand.email, href: `mailto:${brand.email}` },
    { icon: Phone, label: "Phone", value: brand.phoneDisplay, href: brand.phoneHref },
    { icon: MapPin, label: "Location", value: brand.location, href: null },
  ];

  return (
    <Layout hasHero>
      <PageHero eyebrow="Get A Free Quote" title={<>Let's turn clicks<br /><span className="text-spectrum">into customers.</span></>} description="Tell us what you want to grow. Book your free strategy call with Hash Media today." />

      <section className="theme-cream py-24 md:py-32">
        <div className="container grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <FadeUp>
            <p className="section-kicker text-primary">Start a conversation</p>
            <h2 className="display-type mb-10 mt-6 text-[clamp(2.8rem,5vw,5rem)]">Request your <span className="text-spectrum">free quote.</span></h2>
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center rounded-4xl border border-border bg-card px-6 py-16 text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10"><CheckCircle className="h-8 w-8 text-primary" /></div>
                <h3 className="text-3xl font-semibold">Message sent</h3>
                <p className="mt-3 max-w-sm text-muted-foreground">Thanks for reaching out to Hash Media.</p>
                <button className="btn-pill-outline mt-8" onClick={() => { setIsSubmitted(false); setFormData({ name: "", email: "", subject: "", message: "", website: "" }); }}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off">
                <div className="absolute -left-[9999px]" aria-hidden="true"><label htmlFor="website">Website</label><input type="text" id="website" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" /></div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-bold">Name</label>
                    <Input id="name" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} maxLength={200} className={`h-14 rounded-2xl bg-background px-4 ${errors.name ? "border-destructive" : ""}`} />
                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold">Email</label>
                    <Input id="email" name="email" type="email" placeholder="you@company.com" value={formData.email} onChange={handleChange} maxLength={254} className={`h-14 rounded-2xl bg-background px-4 ${errors.email ? "border-destructive" : ""}`} />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-bold">What can we help with?</label>
                  <select id="subject" name="subject" value={formData.subject} onChange={handleChange} className={`flex h-14 w-full rounded-2xl border border-input bg-background px-4 py-2 text-sm outline-none focus:border-primary ${errors.subject ? "border-destructive" : ""}`}>
                    <option value="">Choose a service or goal</option>
                    <optgroup label="Your goal">{quoteGoals.map((item) => <option key={item} value={item}>{item}</option>)}</optgroup>
                    <optgroup label="Services">{services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}</optgroup>
                    <option value="Free quote request">Something else</option>
                  </select>
                  {errors.subject && <p className="text-sm text-destructive">{errors.subject}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold">Message</label>
                  <Textarea id="message" name="message" placeholder="Tell us about your business and where you want to grow..." rows={6} value={formData.message} onChange={handleChange} maxLength={10000} className={`resize-none rounded-2xl bg-background p-4 ${errors.message ? "border-destructive" : ""}`} />
                  {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-pill disabled:opacity-50">{isSubmitting ? "Sending…" : <>Get A Free Quote <Send className="h-4 w-4" /></>}</button>
              </form>
            )}
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="rounded-4xl bg-ink p-8 text-cream md:p-10 lg:sticky lg:top-32">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cream/50">Contact Hash Media</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight">Let's make your next move count.</h2>
              <div className="mt-10 space-y-8">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/20"><item.icon className="h-5 w-5 text-aqua" /></div>
                    <div>
                      <p className="mb-1 text-xs uppercase tracking-wider text-cream/50">{item.label}</p>
                      {item.href ? <a href={item.href} className="font-semibold transition-colors hover:text-aqua">{item.value}</a> : <p className="font-semibold">{item.value}</p>}
                    </div>
                  </div>
                ))}
              </div>
              <a href={brand.website} target="_blank" rel="noreferrer" className="mt-10 flex items-center justify-between border-t border-cream/20 pt-7 text-sm text-cream/60 transition-colors hover:text-aqua">Visit hashmedia.agency <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="theme-cream border-t border-border py-24 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="section-kicker text-primary">FAQ</p>
            <h2 className="display-type mt-7 text-[clamp(3rem,5vw,5rem)]">Questions, <span className="text-spectrum">answered.</span></h2>
          </div>
          <FadeUp>
            <Accordion type="single" collapsible className="w-full border-t border-border">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`} className="border-border">
                  <AccordionTrigger className="py-7 text-left text-xl font-semibold hover:text-primary">{faq.question}</AccordionTrigger>
                  <AccordionContent className="pb-7 leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeUp>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
