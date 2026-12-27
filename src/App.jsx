import { HashRouter, Routes, Route, Link, NavLink } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import { motion } from 'framer-motion';

import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProjectsPage from './pages/ProjectsPage';

import './App.css';

const OWNER = 'Gilberto Gaspar';

const SOCIALS = {
  github: 'https://github.com/GilbertoGaspar',
  linkedin: 'https://www.linkedin.com/in/gaspargilberto/',
  email: 'gilbertogaspar1996@gmail.com',
};

const PAGES = {
  home: {
    title: 'Be Relentless',
    subTitle: 'Projects that make a difference',
  },
  about: {
    title: 'About Me',
  },
  contact: {
    title: 'Lets Talk',
  },
  projects: {
    title: 'My Projects',
  },
};

function App() {
  const { home, about, contact, projects } = PAGES;

  return (
    <HashRouter>
      <Container className='p-0' fluid={true}>
        <Navbar className='border-bottom px-3' bg='transparent' expand='lg'>
          <Navbar.Brand>
            <Link className='g-navbar-brand-link' to='/'>
              {OWNER}
            </Link>
          </Navbar.Brand>

          <Navbar.Toggle className='border-0' aria-controls='navbar-toggle' />
          <Navbar.Collapse id='navbar-toggle'>
            <Nav className='ms-auto'>
              <NavLink end className='nav-link' to='/'>
                <motion.div
                  initial={{ opacity: 0, y: -100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, stiffness: 300 }}
                >
                  Home
                </motion.div>
              </NavLink>
              <NavLink className='nav-link' to='/projects'>
                <motion.div
                  initial={{ opacity: 0, y: -100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, stiffness: 300 }}
                >
                  Projects
                </motion.div>
              </NavLink>
              <NavLink className='nav-link' to='/about'>
                <motion.div
                  initial={{ opacity: 0, y: -100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, stiffness: 300 }}
                >
                  About
                </motion.div>
              </NavLink>
              <NavLink className='nav-link' to='/contact'>
                <motion.div
                  initial={{ opacity: 0, y: -100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, stiffness: 300 }}
                >
                  Contact
                </motion.div>
              </NavLink>
            </Nav>
          </Navbar.Collapse>
        </Navbar>

        <Routes>
          <Route
            path='/'
            element={
              <HomePage
                title={home.title}
                subTitle={home.subTitle}
                text={home.text}
              />
            }
          />
          <Route path='/about' element={<AboutPage title={about.title} />} />
          <Route
            path='/projects'
            element={<ProjectsPage title={projects.title} />}
          />
          <Route
            path='/contact'
            element={<ContactPage title={contact.title} />}
          />
          <Route path='*' element={<h1 className='text-center my-5'>404 Page</h1>} />
        </Routes>

        <Footer owner={OWNER} socials={SOCIALS} />
      </Container>
    </HashRouter>
  );
}

export default App;
