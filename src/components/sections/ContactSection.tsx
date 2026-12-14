import { contacts } from "../../data/site";

export function ContactSection() {
  return (
    <section
      className="family-contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="family-shell">
        <h2 id="contact-title">
          People inside the <em>loop</em>
        </h2>
        <div>
          {contacts.map((person) => (
            <div className="contact-person" key={person.email}>
              <div>
                <h3>{person.name}</h3>
                <p>{person.focus}</p>
              </div>
              <a href={`mailto:${person.email}`}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="3" />
                  <path d="m3 6 9 7 9-7" />
                </svg>
                {person.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
