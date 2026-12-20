import { useState } from 'react';
import { readEmail, resumeUrl, socialLinks } from '../content';
import ExternalLink from './ExternalLink';
import Icon from './Icon';
import Section from './Section';

/** The address as people write it: "https://www.github.com/name/" becomes "github.com/name". */
const readable = (href: string) => href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');

  const copyEmail = async () => {
    const address = readEmail();
    // Browsers can refuse clipboard access. Showing the address still lets the visitor use it.
    setEmail(address);
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section id="contact" title="Contact">
      <p className="contact-lead">Let’s talk.</p>
      <ul className="contact-list">
        <li>
          <div className="contact-item">
            <Icon name="mail" />
            <div>
              <h3>Email</h3>
              <p role="status">
                {copied && <span className="visually-hidden">Copied </span>}
                {email || 'Copy my address'}
              </p>
            </div>
            <button type="button" className="button is-primary" onClick={copyEmail}>
              <Icon name={copied ? 'check' : 'copy'} />{copied ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </li>
        {socialLinks.map(({ label, href, icon }) => (
          <li key={label}>
            <ExternalLink href={href} className="contact-item">
              <Icon name={icon} />
              <div>
                <h3>{label}</h3>
                <p>{readable(href)}</p>
              </div>
              <Icon name="arrow" />
            </ExternalLink>
          </li>
        ))}
        <li>
          <ExternalLink href={resumeUrl} className="contact-item">
            <Icon name="document" />
            <div>
              <h3>Resume</h3>
              <p>Open the PDF</p>
            </div>
            <Icon name="arrow" />
          </ExternalLink>
        </li>
      </ul>
    </Section>
  );
}
