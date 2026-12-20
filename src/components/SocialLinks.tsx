import { socialLinks } from '../content';
import ExternalLink from './ExternalLink';
import Icon from './Icon';

export default function SocialLinks() {
  return (
    <ul className="social">
      {socialLinks.map(({ label, href, icon }) => (
        <li key={label}>
          <ExternalLink href={href} className="icon-button">
            <Icon name={icon} />
            <span className="visually-hidden">{label}</span>
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
