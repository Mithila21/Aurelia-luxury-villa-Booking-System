import { motion } from 'framer-motion';

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function CurtainImage({ src, alt, className = '', imgClassName = '', onClick }) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ clipPath: 'inset(14% 0% 14% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className={imgClassName}
      />
    </motion.div>
  );
}

export function MaskedHeading({ children, className = '', as = 'h2', delay = 0 }) {
  const Tag = motion[as] || motion.h2;
  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}