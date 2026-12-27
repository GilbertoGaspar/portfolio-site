import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function CardInfo({
  title,
  subTitle,
  link,
  linkText,
  subLink,
  subLinkText,
  isWithInSite = false,
}) {
  return (
    <motion.div
      className='g-card-info'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <p className='g-card-title'>{title}</p>
      <p className='g-card-sub-title'>{subTitle}</p>
      {isWithInSite ? (
        <Link className='me-2' to={link}>
          <FaExternalLinkAlt className='me-1' />
          {linkText}
        </Link>
      ) : (
        <a
          className='me-2'
          href={link}
          target='_blank'
          rel='noopener noreferrer'
        >
          <FaExternalLinkAlt className='me-1' />
          {linkText}
        </a>
      )}{' '}
      {subLink && (
        <a
          className='me-2'
          href={subLink}
          target='_blank'
          rel='noopener noreferrer'
        >
          <FaGithub className='me-1' />
          {subLinkText}
        </a>
      )}
    </motion.div>
  );
}
