import { motion, useReducedMotion } from "framer-motion";

interface AnimatedMeshProps {
  className?: string;
}

const AnimatedMesh = ({ className = "" }: AnimatedMeshProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="mesh-base absolute inset-0" />
      <motion.div
        className="mesh-orb mesh-orb-a"
        animate={reduceMotion ? undefined : { x: [0, 90, -30, 0], y: [0, 45, 110, 0], scale: [1, 1.12, 0.94, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="mesh-orb mesh-orb-b"
        animate={reduceMotion ? undefined : { x: [0, -100, 30, 0], y: [0, -80, -20, 0], scale: [1, 0.9, 1.14, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="mesh-orb mesh-orb-c"
        animate={reduceMotion ? undefined : { x: [0, 55, -65, 0], y: [0, 90, 20, 0], scale: [1, 1.18, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="hero-vignette absolute inset-0" />
      <div className="grid-overlay absolute inset-0" />
    </div>
  );
};

export default AnimatedMesh;
