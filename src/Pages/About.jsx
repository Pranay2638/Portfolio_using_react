// import React from 'react';

// const Frontend = ["HTML/CSS","Tailwind CSS","Javascript","React.js"];
// const Backend = ["Node.js","Express.js","MongoDB","PostgreSQL"];
// const Tools = ["Git","Github","VS Code","Figma"]

// const FrontendSkills = () =>{
//     return(
//         <ul className='list-disc ml-8'>
//             {Frontend.map((skills,index) => {
//                 return <li key={index} className="text-gray-400 marker:text-blue-400">{skills}
//                 </li>
//             })}
//         </ul>
//     )
// }

// const BackendSkills = () =>{
//     return(
//         <ul className='list-disc ml-8'>
//             {Backend.map((skills,index) => {
//                 return <li key={index} className="text-gray-400 marker:text-blue-400">{skills}
//                 </li>
//             })}
//         </ul>
//     )
// }

// const ToolsSkills = () =>{
//     return(
//         <ul className='list-disc ml-8'>
//             {Tools.map((skills,index) => {
//                 return <li key={index} className="text-gray-400 marker:text-blue-400">{skills}
//                 </li>
//             })}
//         </ul>
//     )
// }

// const About = () => {
//     return(
//      <>
//         <div className="w-full min-h-screen bg-[#0c0c14] ">
//            <div className="w-full min-h-[20vh] text-center flex flex-col items-center ">
//                 <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-gradient-to-r from-blue-600 to-purple-300 text-transparent bg-clip-text text-glow">About Me</h1>
//                 <p className="max-w-[800px] text-xl text-gray-400 px-4 py-4 flex">A passionate developer with a keen eye for detail and a love for creating intuitive user experiences</p>
//            </div>
//            <div className="w-full min-h-[50vh] flex ">
//                 <div className="w-full md:w-[45%] flex flex-col ml-15 mt-10 border rounded-md border-gray-800">
//                   <h1 className="font-bold text-gray-200 mt-6 ml-4 text-3xl font-bold">My Journey</h1> 
//                   <p className="text-gray-400 mt-8 ml-4 mr-4 text-lg">Hi techies, my self Pranay Verma a tech enthusiast and an upcoming finnest Developer.I love to code and always curious to know about new Technologies.</p>
//                   <p className="text-gray-400 mt-4 ml-4 mr-4 text-lg">I am an Engineering Student Pursuing Computer Engineering from Mumbai University.I have started my journey as a self-taught developer, learning through online resources and building projects. Also in my learning journey i have connected with some enthusiast techies who are also playing a vital role in my learing journey for which i am very greatful</p> 
//                 </div> 
//                 <div className="w-full md:w-[45%] flex flex-col ml-30 mt-10 border rounded-md border-gray-800">
//                     <h1 className="font-bold text-gray-200 mt-6 ml-4 text-3xl font-bold">My Skills</h1> 
//                     <div className="mt-6 ml-4 min-h-[35vh] flex flex-wrap">
//                        <div className='w-[50%] min-h-[50%]'>
//                           <h1 className="font-bold text-gray-200 ml-4 text-lg font-bold">
//                           Frontend
//                           </h1>
//                           <FrontendSkills />
//                        </div>
//                        <div className='w-[50%] min-h-[50%]'>
//                           <h1 className="font-bold text-gray-200 ml-4 text-lg font-bold">
//                           Backend
//                           </h1>
//                           <BackendSkills />
//                        </div>
//                        <div className='w-[50%] min-h-[50%]'>
//                           <h1 className="font-bold text-gray-200 ml-4 text-lg font-bold">
//                           Tools
//                           </h1>
//                           <ToolsSkills />
//                        </div>
//                     </div> 
//                 </div>
//            </div>
//         </div>
//      </>
//     )
// }
// export default About;

import { motion } from "framer-motion";

const Frontend = ["HTML/CSS", "Tailwind CSS", "JavaScript", "React.js"];
const Backend = ["Node.js", "Express.js", "MongoDB", "PostgreSQL"];
const Tools = ["Git", "GitHub", "VS Code", "Figma"];

const SkillList = ({ title, skills }) => (
  <div className="w-full md:w-[50%] min-h-[50%]">
    <h1 className="font-bold text-gray-200 text-lg">{title}</h1>
    <ul className="list-disc ml-6">
      {skills.map((skill, index) => (
        <li key={index} className="text-gray-400 marker:text-blue-400">
          {skill}
        </li>
      ))}
    </ul>
  </div>
);

const About = () => {
  return (
    <div id="about" className="w-full min-h-screen bg-[#0c0c14] px-6 md:px-12 py-10">
      {/* Section Title */}
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-300 text-transparent bg-clip-text">
          About Me
        </h1>
        <p className="max-w-[800px] mx-auto text-lg text-gray-400 mt-4">
          A passionate developer with a keen eye for detail and a love for creating intuitive user experiences.
        </p>
      </div>

      {/* About & Skills Sections */}
      <div className="flex flex-col md:flex-row justify-center items-start mt-10 gap-8">
        {/* My Journey */}
        <div className="w-full md:w-[45%]  p-6 rounded-lg border border-gray-900 shadow-md">
          <h2 className="text-3xl font-bold text-gray-200">My Journey</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Hi Techies, I'm Pranay Verma, a tech enthusiast and an aspiring full-stack developer. I love coding and am
            always curious about new technologies.
          </p>
          <p className="text-gray-400 mt-4 text-lg">
            I am currently pursuing Computer Engineering from Mumbai University. I started my journey as a self-taught
            developer, learning through online resources and building projects. Along the way, I've connected with
            like-minded tech enthusiasts who have played a vital role in my learning journey, for which I am truly
            grateful.
          </p>
        </div>

        {/* My Skills */}
        <div className="w-full md:w-[45%] p-6 rounded-lg border border-gray-900 shadow-md">
          <h2 className="text-3xl font-bold text-gray-200">My Skills</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <SkillList title="Frontend" skills={Frontend} />
            <SkillList title="Backend" skills={Backend} />
            <SkillList title="Tools" skills={Tools} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
