import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Footer({ profile, onCopyEmail }) {
  const currentYear = new Date().getFullYear();

  return (
    <section className='contact-sec' id='contact'>
      <div className='wrap'>
        <div className='sec-k'>03 // CONTACT</div>
        <h2 className='contact-h2'>
          Let&apos;s build something <em>great.</em>
        </h2>
        <p className='hero-lead'>
          Open to impactful software engineering roles and collaborations. Reach out
          directly by email or connect on GitHub and LinkedIn.
        </p>

        <div className='actions'>
          <button type='button' className='btn-p' onClick={onCopyEmail}>
            Copy {profile.socials.email}
          </button>
          <a
            className='btn-s'
            href={`mailto:${profile.socials.email}`}
            target='_blank'
            rel='noopener noreferrer'
          >
            Open mail client ↗
          </a>
        </div>

        <footer className='footer-bar'>
          <span className='footer-copy'>
            © {currentYear} {profile.owner}. All rights reserved.
          </span>
          <div className='foot-links'>
            <a
              href={`mailto:${profile.socials.email}`}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FaEnvelope size={13} aria-hidden='true' />
              EMAIL ↗
            </a>
            <a
              href={profile.socials.github}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FaGithub size={14} aria-hidden='true' />
              GITHUB ↗
            </a>
            <a
              href={profile.socials.linkedin}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FaLinkedin size={14} aria-hidden='true' />
              LINKEDIN ↗
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
