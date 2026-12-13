import { contacts } from "../../data/site";

export function ContactSection() {
  return (
    <section
      className="family-contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="family-shell">
        <div className="contact-intro">
          <h2 id="contact-title">
            People inside the <em>loop</em>
          </h2>
        </div>
        <div className="contact-people">
          {contacts.map((person) => (
            <div className="contact-person" key={person.email}>
              <p>{person.focus}</p>
              <h3>{person.name}</h3>
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </div>
          ))}
          <div className="contact-follow">
            <p>Follow our work</p>
            <a href="https://www.linkedin.com/company/loopapplications/">
              linkedin.com/<wbr />company/<wbr />loopapplications
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
