import React from "react";

const ProjectCard = (props) => {
  return (
    <>
      <div
        id="card1-row1"
        className="group relative w-full h-full transition-all hover:rounded-4xl overflow-hidden"
      >
        <img
          className="w-full h-full object-cover"
          src={props.image1}
          alt="cardImage"
        />
        <div className="opacity-0 group-hover:opacity-100 transition-all w-full h-full bg-black/25 absolute top-0 left-0 flex items-center justify-center">
          <h2 className="uppercase text-5xl text-white font-oswald border rounded-full px-6 py-1 ">
            voir le projet
          </h2>
        </div>
      </div>

      <div
        id="card2-row1"
        className="group relative w-full h-full transition-all hover:rounded-4xl overflow-hidden"
      >
        <img
          className="w-full h-full object-cover"
          src={props.image2}
          alt="CardImage"
        />
        <div className="opacity-0 group-hover:opacity-100 transition-all w-full h-full bg-black/25 absolute top-0 left-0 flex items-center justify-center">
          <h2 className="uppercase text-5xl text-white font-oswald border rounded-full px-6 py-1 ">
            voir le projet
          </h2>
        </div>
      </div>
    </>
  );
  
};

export default ProjectCard;
