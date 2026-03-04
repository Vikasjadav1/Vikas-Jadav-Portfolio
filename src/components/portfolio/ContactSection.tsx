import { useState } from "react";
import { Mail, MapPin, Send, Linkedin, Github, Instagram, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/vikas-jadav-83605b318" },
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
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Contact</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-semibold tracking-tight mb-4">
            Let's work together
          </h2>
          <p className="fade-up text-muted-foreground max-w-lg mx-auto">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left — Info Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="stagger-card glass-card-hover p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <Mail className="w-4.5 h-4.5 text-foreground" />
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">Email</div>
                <a href="mailto:vikassen472@gmail.com" className="text-sm font-medium hover:text-muted-foreground transition-colors">
                  vikassen472@gmail.com
                </a>
              </div>
            </div>

            <div className="stagger-card glass-card-hover p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <Phone className="w-4.5 h-4.5 text-foreground" />
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">Phone</div>
                <a href="tel:+919630585658" className="text-sm font-medium hover:text-muted-foreground transition-colors">
                  +91 96305 85658
                </a>
              </div>
            </div>

            <div className="stagger-card glass-card-hover p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4.5 h-4.5 text-foreground" />
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">Location</div>
                <div className="text-sm font-medium">Ujjain, India</div>
              </div>
            </div>

            {/* Social Links */}
            <div className="stagger-card glass-card p-6">
              <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-4">Connect with me</div>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300 group"
                    aria-label={s.label}
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-3">
            <div className="fade-up glass-card p-8">
              <div className="flex items-center gap-2 mb-6">
                <MessageCircle className="w-5 h-5 text-muted-foreground" />
                <h3 className="text-lg font-medium">Send a message</h3>
              </div>

              {sent && (
                <div className="mb-6 p-4 rounded-xl bg-muted text-foreground text-sm text-center flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Message sent successfully!
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-muted-foreground uppercase tracking-wider mb-2 block">Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                    />
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-[11px] text-muted-foreground uppercase tracking-wider mb-2 block">Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field"
                    />
                    {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground uppercase tracking-wider mb-2 block">Message</label>
                  <textarea
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="input-field resize-none"
                  />
                  {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  <Send className="w-4 h-4" />
                  Send Message
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
