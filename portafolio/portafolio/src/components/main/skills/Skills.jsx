import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
} from "react-icons/fa";

import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiMongodb,
  SiPostman,
  SiDotnet,
} from "react-icons/si";

import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section id="skills" className="container py-5">
      <motion.h2
        className="display-4 fw-bold text-center mb-5"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Mis Tecnologías
      </motion.h2>

      <div className="row g-4">
        {/* Frontend */}
        <div className="col-md-6 col-lg-3">
          <motion.div
            whileHover={{ y: -10 }}
            className="card bg-dark border-secondary h-100"
          >
            <div className="card-body text-center">
              <h4 className="mb-4">Frontend</h4>

              <div className="d-flex flex-wrap justify-content-center gap-4 fs-1">
                <FaReact />

                <SiJavascript />

                <SiHtml5 />

                <SiCss />

                <FaBootstrap />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Backend */}

        <div className="col-md-6 col-lg-3">
          <motion.div
            whileHover={{ y: -10 }}
            className="card bg-dark border-secondary h-100"
          >
            <div className="card-body text-center">
              <h4 className="mb-4">Backend</h4>

              <div className="d-flex flex-wrap justify-content-center gap-4 fs-1">
                <FaNodeJs />

                <SiDotnet />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Base de datos */}

        <div className="col-md-6 col-lg-3">
          <motion.div
            whileHover={{ y: -10 }}
            className="card bg-dark border-secondary h-100"
          >
            <div className="card-body text-center">
              <h4 className="mb-4">Base de Datos</h4>

              <div className="d-flex flex-wrap justify-content-center gap-4 fs-1">
                <SiMongodb />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Herramientas */}

        <div className="col-md-6 col-lg-3">
          <motion.div
            whileHover={{ y: -10 }}
            className="card bg-dark border-secondary h-100"
          >
            <div className="card-body text-center">
              <h4 className="mb-4">Herramientas</h4>

              <div className="d-flex flex-wrap justify-content-center gap-4 fs-1">
                <FaGitAlt />

                <FaGithub />

                <SiPostman />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
