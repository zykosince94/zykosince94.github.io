import { skills } from '../content';
import Section from './Section';
import Tools from './Tools';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skills">
        {skills.map(({ title, text, groups }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            {groups.map(({ name, tools }) => <Tools key={name} title={name} items={tools} />)}
          </article>
        ))}
      </div>
    </Section>
  );
}
