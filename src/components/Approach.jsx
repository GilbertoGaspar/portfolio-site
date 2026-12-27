import { motion } from 'framer-motion';

export default function Approach({ capabilities }) {
  return (
    <section className='sec' id='approach'>
      <div className='wrap'>
        <div className='sec-k'>02 // ENGINEERING CRAFT</div>
        <h2 className='sec-h2'>
          Built for <em>speed</em> and longevity.
        </h2>

        <div className='cap-grid'>
          {capabilities.map((cap, index) => (
            <motion.div
              className='cap-card'
              key={cap.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <span>{cap.num}</span>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
