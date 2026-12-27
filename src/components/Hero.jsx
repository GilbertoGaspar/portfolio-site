import { motion } from 'framer-motion';

export default function Hero({ profile, mode, onCopyEmail }) {
  const bgUrl = mode === 'day' ? profile.backgrounds.day : profile.backgrounds.night;

  return (
    <section className='hero' id='top'>
      <div
        className='hero-art'
        aria-hidden='true'
        style={{ backgroundImage: `url(${bgUrl})` }}
      />
      <div className='hero-scrim' aria-hidden='true' />

      <div className='wrap'>
        <motion.div
          className='eyebrow'
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className='px-dot' aria-hidden='true' />
          <span>{profile.role.toUpperCase()}</span>
        </motion.div>

        <motion.h1
          className='hero-h1'
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Be <em>relentless.</em>
          <br />
          Ship software that lasts.
        </motion.h1>

        <motion.div
          className='hero-grid'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
        >
          <div>
            <p className='hero-lead'>
              I&apos;m <strong>{profile.owner}</strong> — crafting responsive,
              accessible, and scalable web applications. I pair modern{' '}
              <strong>React &amp; Next.js</strong> engineering with{' '}
              <strong>AI-native workflows</strong> to deliver polished products at
              speed.
            </p>
            <div className='actions'>
              <a href='#work' className='btn-p'>
                Selected work ↓
              </a>
              <button
                type='button'
                className='btn-s'
                onClick={onCopyEmail}
                title='Click to copy email address'
              >
                {profile.socials.email}
              </button>
            </div>
          </div>

          <aside className='nyc-card' aria-label='Developer summary'>
            <div className='nyc-card-head'>
              <span>FIRE_ESCAPE.SYS</span>
              <span>{mode === 'day' ? 'DAYLIGHT' : 'LIGHTS OFF'}</span>
            </div>
            <div className='nyc-row'>
              <span>Role</span>
              <strong>{profile.role}</strong>
            </div>
            <div className='nyc-row'>
              <span>Core Stack</span>
              <strong>{profile.coreStack}</strong>
            </div>
            <div className='nyc-row'>
              <span>Scene</span>
              <strong>
                {mode === 'day' ? 'NYC Morning (Pixel Art)' : 'NYC Night (Pixel Art)'}
              </strong>
            </div>
            <div className='nyc-row'>
              <span>Status</span>
              <strong>{profile.status}</strong>
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
