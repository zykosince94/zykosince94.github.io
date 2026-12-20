import { featuredProject, Project, projects } from '../content';
import ExternalLink from './ExternalLink';
import Icon from './Icon';
import PictureGrid from './PictureGrid';
import Section from './Section';
import ZoomImage from './ZoomImage';

function ProjectText({ project }: { project: Project }) {
  return (
    <div className="project-text">
      <p className="project-kind">{project.kind}</p>
      <h3>{project.name}</h3>
      <p>{project.text}</p>
      {project.award && <p className="award">{project.award}</p>}
      {project.links && (
        <div className="actions">
          {project.links.map(({ label, href, icon }) => (
            <ExternalLink key={label} href={href} className={`button${icon === 'play' ? ' is-primary' : ''}`}>
              <Icon name={icon} />{label}<span className="visually-hidden"> {project.name}</span>
            </ExternalLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const { strip } = featuredProject;

  return (
    <Section id="projects" title="Personal projects">
      <article className="featured">
        <ZoomImage src={featuredProject.image} alt={featuredProject.imageAlt} />
        <ProjectText project={featuredProject} />
        <ZoomImage className="strip" src={strip.image} alt={strip.alt} opened={<PictureGrid strip={strip} />} />
      </article>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.name}>
            <ZoomImage className={`is-${project.imageEdge}`} src={project.image} alt={project.imageAlt} />
            <ProjectText project={project} />
          </article>
        ))}
      </div>
    </Section>
  );
}
