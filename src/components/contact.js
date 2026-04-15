function ContactLink({ href, label, icon }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="contact-link">
      <span className="contact-icon">{icon}</span>
      <span>{label}</span>
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">

        <h2 className="section-title">Get In Touch</h2>

        <p className="contact-subtitle">

          I'm open to internships, collaborations, and new opportunities.
          Feel free to reach out!
        </p>
        <div className="contact-links">
          <ContactLink
            href="mailto:benny.lgonzalez20@gmail.com"

            label="benny.lgonzalez20@gmail.com"
            icon="✉"
          />
          <ContactLink
            href="https://www.linkedin.com/in/benny-lizardo-631316286"

            label="Benny Lizardo | LinkedIn"
            icon="in"
          />
          <ContactLink
            href="https://github.com/Plpforlife2027"
            
            label="Plpforlife2027 | GitHub"
            icon="</>"
          />
        </div>
      </div>
    </section>
  );
}