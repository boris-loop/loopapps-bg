export function SocialSection() {
  return (
    <section
      className="family-social family-shell"
      id="social"
      aria-labelledby="social-title"
    >
      <h2 id="social-title">Follow our work</h2>
      <a
        className="social-link"
        href="https://www.linkedin.com/company/loopapplications/"
      >
        <svg
          width="36"
          height="36"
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
          LinkedIn
          <span className="social-url">
            linkedin.com/company/
            <wbr />
            loopapplications
          </span>
        </span>
      </a>
    </section>
  );
}
