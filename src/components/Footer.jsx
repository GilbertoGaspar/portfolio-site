import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaGithubSquare, FaLinkedin } from 'react-icons/fa';
import { ImMail } from 'react-icons/im';

function Footer({ owner, socials }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='mt-5'>
      <Container fluid={true}>
        <Row className='border-top justify-content-between align-items-center p-3'>
          <Col className='p-0' md='auto' sm={12}>
            {owner}{' '}
            <a
              className='footer__link'
              href={socials.github}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='GitHub'
            >
              <FaGithubSquare size='1.5rem' />
            </a>{' '}
            <a
              className='footer__link'
              href={socials.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
            >
              <FaLinkedin size='1.5rem' />
            </a>{' '}
            <a
              className='footer__link'
              href={`mailto:${socials.email}`}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Email'
            >
              <ImMail size='1.4rem' />
            </a>
          </Col>
          <Col className='p-0 d-flex justify-content-md-end mt-2 mt-md-0' md='auto' sm={12}>
            Copyright © {currentYear} - {owner}. All Rights Reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
