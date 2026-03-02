import { useState } from "react";
import { Mail, MapPin, Send, Linkedin, Github, Instagram } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/Vikas-Jadav" },
  { icon: Github, label: "GitHub", href: "https://github.com/Vikasjadav1" },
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
    <section id="contact" className="scroll-section section-padding relative">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <span className="fade-up tag-pill mb-4 inline-block">Contact</span>
          <h2 className="fade-up font-display text-3xl md:text-4xl font-bold tracking-tight">
            Get in <span className="gradient-text">touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="fade-up bento-card flex items-center gap-3">
            <span className="text-xl">📧</span>
            <div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-wider">Email</div>
              <div className="text-sm font-medium">vikassen472@gmail.com</div>
            </div>
          </div>
          <div className="fade-up bento-card flex items-center gap-3">
            <span className="text-xl">📍</span>
            <div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-wider">Location</div>
              <div className="text-sm font-medium">Ujjain, India</div>
            </div>
          </div>
          <div className="fade-up bento-card flex items-center justify-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                aria-label={s.label}
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="fade-up bento-card">
          {sent && (
            <div className="mb-6 p-4 rounded-xl bg-accent/10 border border-accent/20 text-accent text-sm text-center font-medium">
              ✨ Message sent successfully!
            </div>
          )}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
              />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-field"
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>
            <div className="col-span-full">
              <textarea
                placeholder="Your Message..."
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-field resize-none"
              />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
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
