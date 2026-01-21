import React from "react";

const ProjectCard = ({ title, description, image, tags, link }) => {
    return (
      <div className=" border border-gray-700 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 p-5 max-w-md">
        {/* Project Image */}
        <img src={image} alt={title} className="w-full h-48 object-cover rounded-lg" />
  
        {/* Project Details */}
        <div className="mt-4 space-y-4">
          <h2 className="text-xl font-bold text-gray-100">{title}</h2>
          <p className="text-gray-400 mt-2">{description}</p>
  
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-3">
            {tags.map((tag, index) => (
              <span key={index} className="text-sm bg-gray-900 text-white px-3 py-1 rounded-md">
                {tag}
              </span>
            ))}
          </div>
  
          {/* View Project Button */}
          <button className="w-[15vh] border border-gray-800 py-2 mt-2 rounded-md hover:opacity-80    transition-opacity duration-300">
            <a
             href={link}
             target="_blank"
             rel="noopener noreferrer"
             className=" text-center text-white "
            >View Project</a>
            </button>
        </div>
      </div>
    );
  };

const Projects = () => {
    return(
        <>
        <div id="projects" className="w-full min-h-[90vh] bg-[#0c0c14] ">
            <div className="w-full text-center flex flex-col items-center">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl 
                   bg-gradient-to-r from-blue-600 to-purple-400 text-transparent bg-clip-text 
                    leading-normal px-2">My Projects</h1>
               <p className="text-gray-400 px-2 py-4 text-lg">A Showcase of my recent work and personal Projects</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 p-10 bg-[#0c0c14]">
                {/* <ProjectCard
                  title="E-commerce Platform"
                  description="A full-stack e-commerce platform built with Next.js, Tailwind CSS, and Stripe integration."
                  image="https://via.placeholder.com/500x300"
                  tags={["Next.js", "Tailwind CSS", "Stripe"]}
                  link="#"
                /> */}

               <ProjectCard
                 title="Chat Application"
                 description="A real-time chat app with WebSocket and Socket.io for instant messaging."
                 image="https://via.placeholder.com/500x300"
                 tags={["React", "Node.js", "Socket.io"]}
                 link="#"
               />
               <ProjectCard
                 title="online Learning Platform"
                 description="A real-time chat app with WebSocket and Socket.io for instant messaging."
                 image="https://via.placeholder.com/500x300"
                 tags={["React", "Node.js", "Socket.io"]}
                 link="#"
               />
                <ProjectCard
                 title="Blog Platform"
                 description="A real-time chat app with WebSocket and Socket.io for instant messaging."
                 image="https://media.licdn.com/dms/image/v2/D4D22AQHqQppzRMeuKA/feedshare-shrink_1280/feedshare-shrink_1280/0/1729693211893?e=1746057600&v=beta&t=m2gF951XYE90bUSmTnzXw0--L8v7hJhwMusOAkXxg6g"
                 tags={["React", "Node.js", "Socket.io"]}
                 link="https://lnkd.in/dn-t_Mxb"
               />
           </div>
        </div>
        </>
    )
}
export default Projects;