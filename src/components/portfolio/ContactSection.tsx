import { useState } from "react";
import { Mail, MapPin, Send, Linkedin, Github, Instagram } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-80 h-80 top-10 -left-20" />
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="fade-up text-sm font-semibold text-primary tracking-wider uppercase">Contact</span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold mt-3">
            Let's <span className="text-gradient">Connect</span>
          </h2>
        </div>

        <div className="stagger-container grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <div className="stagger-card glass-card-hover p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Email</div>
              <div className="text-sm font-medium">vikas@example.com</div>
            </div>
          </div>
          <div className="stagger-card glass-card-hover p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Location</div>
              <div className="text-sm font-medium">Ujjain, India</div>
            </div>
          </div>
          <div className="stagger-card glass-card-hover p-5 flex items-center justify-center gap-4">
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors" aria-label={s.label}>
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="fade-up glass-card p-8">
          {sent && (
            <div className="mb-6 p-4 rounded-xl bg-primary/10 text-primary text-sm font-medium text-center">
              Message sent successfully! I'll get back to you soon.
            </div>
          )}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="col-span-1">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
              />
              {errors.name && <p className="text-xs text-accent mt-1">{errors.name}</p>}
            </div>
            <div className="col-span-1">
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field"
              />
              {errors.email && <p className="text-xs text-accent mt-1">{errors.email}</p>}
            </div>
            <div className="col-span-full">
              <textarea
                placeholder="Your Message..."
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-field resize-none"
              />
              {errors.message && <p className="text-xs text-accent mt-1">{errors.message}</p>}
            </div>
            <button type="submit" className="col-span-full btn-primary justify-center">
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
