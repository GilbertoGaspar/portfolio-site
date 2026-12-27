import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function Projects({ projects }) {
  return (
    <section className='sec' id='work'>
      <div className='wrap'>
        <div className='sec-k'>01 // SELECTED WORK</div>
        <h2 className='sec-h2'>
          Projects that make a <em>difference.</em>
        </h2>

        {projects.map((project, index) => (
          <motion.article
            className='proj-row'
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.2) }}
          >
            <div>
              <div className='proj-num'>
                {project.num} — {project.category}
              </div>
              <h3 className='proj-name'>{project.title}</h3>
              <p className='proj-desc'>{project.description}</p>
              <div className='tags'>
                {project.stack.map((tech) => (
                  <span className='tag' key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className='links'>
                <a
                  href={project.demoUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <FaExternalLinkAlt size={12} aria-hidden='true' />
                  Live Demo ↗
                </a>
                <a
                  href={project.sourceUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <FaGithub size={14} aria-hidden='true' />
                  Source Code ↗
                </a>
              </div>
            </div>

            <a
              className='media'
              href={project.demoUrl}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`Open ${project.title} live demo`}
            >
              <img
                src={project.imgSrc}
                alt={`${project.title} web application preview`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
