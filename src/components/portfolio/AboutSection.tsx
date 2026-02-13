const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "40+", label: "Projects Completed" },
  { value: "20+", label: "Happy Clients" },
];

const AboutSection = () => {
  return (
    <section id="about" className="scroll-section section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="fade-up text-sm font-medium text-primary tracking-wider uppercase">About Me</span>
            <h2 className="fade-up font-heading text-4xl md:text-5xl font-bold mt-3 mb-6">
              Passionate About
              <br />
              <span className="text-gradient">Great Software</span>
            </h2>
            <p className="fade-up text-muted-foreground leading-relaxed mb-4">
              I'm a full-stack developer with a passion for building scalable and 
              user-friendly web applications. With experience across the entire stack, 
              I bring ideas to life with clean code and thoughtful design.
            </p>
            <p className="fade-up text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, 
              contributing to open source, or mentoring aspiring developers.
            </p>
          </div>
          <div className="stagger-container grid grid-cols-1 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="stagger-card glass-card-hover p-6 text-center">
                <div className="font-heading text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
