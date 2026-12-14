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
        <div className="contact-people">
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
        <a
          className="contact-follow"
          href="https://www.linkedin.com/company/loopapplications/"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2ZM5.4 3.3a2 2 0 1 0 0 4 2 2 0 1 0 0-4ZM3.7 9v11.4h3.4V9Zm5.6 0v11.4h3.5v-6c0-1.6.6-2.7 2.2-2.7 1.5 0 1.9 1 1.9 2.7v6h3.5v-6.7c0-3.1-1.1-5-4.1-5-1.7 0-3 .8-3.6 1.9V9Z"
            />
          </svg>
          <span>
            Follow our work
            <span className="contact-url">
              linkedin.com/company/
              <wbr />
              loopapplications
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
