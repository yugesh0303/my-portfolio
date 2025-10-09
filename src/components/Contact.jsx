import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <motion.div
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6 text-center">
        {/* Title */}
        <h2 className="text-3xl font-bold mb-6">
          Contact <span className="text-purple">Me</span>
        </h2>

        <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
          I’m always open to connecting, collaborating, or discussing new
          opportunities in development and technology.
        </p>

        {/* Contact Info */}
        <div className="bg-dark-300 rounded-2xl p-8 max-w-lg mx-auto shadow-lg">
          <div className="space-y-4 text-gray-300">
            <p>
              <span className="text-purple font-semibold">Name:</span> YUGESH NALIN
            </p>
            <p>
              <span className="text-purple font-semibold">Phone:</span>{" "}
              <a href="tel:+916383158008" className="hover:text-purple transition">
                +91 63831 58008
              </a>
            </p>
            <p>
              <span className="text-purple font-semibold">Email:</span>{" "}
              <a
                href="mailto:yugeshnalin.r.2022.cse@ritchennai.edu.in"
                className="hover:text-purple transition"
              >
                yugeshnalin.r.2022.cse@ritchennai.edu.in
              </a>
            </p>
            <p>
              <span className="text-purple font-semibold">LinkedIn:</span>{" "}
              <a
                href="https://www.linkedin.com/in/yugesh-nalin-r-3494a0293/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-purple transition"
              >
                linkedin.com/in/yugeshnalin
              </a>
            </p>
          </div>

          {/* Resume Button */}
          <motion.a
            href="https://drive.google.com/file/d/1SnNH2Fd8EHNs2ymcCtGPBruZEVJeFCDn/view?usp=sharing" // replace with your actual resume file path
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block mt-8 bg-purple text-white px-6 py-3 rounded-md font-semibold transition-all duration-300 hover:bg-purple/80"
          >
            View Resume
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
