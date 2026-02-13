import { Mail, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="scroll-section section-padding relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="fade-up text-sm font-medium text-primary tracking-wider uppercase">Contact</span>
          <h2 className="fade-up font-heading text-4xl md:text-5xl font-bold mt-3">
            Let's <span className="text-gradient">Connect</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="stagger-card glass-card-hover p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Email</div>
              <div className="font-medium">hello@portfolio.dev</div>
            </div>
          </div>
          <div className="stagger-card glass-card-hover p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Location</div>
              <div className="font-medium">San Francisco, CA</div>
            </div>
          </div>
        </div>
        <div className="fade-up glass-card p-8">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Name"
              className="col-span-1 bg-secondary/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
            <input
              type="email"
              placeholder="Email"
              className="col-span-1 bg-secondary/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
            <textarea
              placeholder="Your message..."
              rows={5}
              className="col-span-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />
            <button
              type="button"
              className="col-span-full flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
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
