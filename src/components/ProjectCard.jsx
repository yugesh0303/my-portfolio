import React from "react";

const ProjectCard = ({ title, description, image, tech, code }) => {
  return (
    <div
      className="bg-dark-300 rounded-2xl overflow-hidden hover:-translate-y-2
      transition-transform duration-300 cursor-pointer"
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-dark-400 rounded-full text-sm mr-2 text-gray-300"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
            <a href={code} className="flex-1 text-center bg-purple text-white px-4 py-2 rounded-lg hover:bg-purple/90 transition">Code</a>

            </div>
      </div>
    </div>
  );
};

export default ProjectCard;
