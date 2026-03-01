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
    <section id="contact" className="scroll-section section-padding relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Contact</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-bold tracking-tight">
            Get in <span className="gradient-text">touch</span>
          </h2>
        </div>

        <div className="stagger-container grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="stagger-card glass-card-hover p-5 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 opacity-60" />
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg">
              <Mail className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-wider">Email</div>
              <div className="text-sm font-medium">vikassen472@gmail.com</div>
            </div>
          </div>
          <div className="stagger-card glass-card-hover p-5 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-yellow-500 opacity-60" />
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0 shadow-lg">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-wider">Location</div>
              <div className="text-sm font-medium">Ujjain, India</div>
            </div>
          </div>
          <div className="stagger-card glass-card-hover p-5 flex items-center justify-center gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg" aria-label={s.label}>
                <s.icon className="w-4 h-4 text-white" />
              </a>
            ))}
          </div>
        </div>

        <div className="fade-up glass-card p-8">
          {sent && (
            <div className="mb-6 p-4 rounded-xl gradient-bg text-white text-sm text-center font-medium">
              ✨ Message sent successfully!
            </div>
          )}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
              />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div className="col-span-1">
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
