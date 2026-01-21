import { MapPin } from "lucide-react";
import Navbar from "../components/navbar"
import About from "./About";
import Projects from "./Projects";
import { motion } from "framer-motion";
import Contact from "./Contact";
import Footer from "../components/footer.jsx";

const Home = () => {
    return(
        <>
          <Navbar />
          {/* <div className="w-full min-h-[90vh] bg-[#0c0c14] flex items-center">
            <div className="w-1/2 min-h-[50vh] flex flex-col justify-center ml-15 mt-10">
               <h1 className="text-6xl font-bold text-gray-300 ">
                 Hi, I'm 
                 <span className="ml-2 bg-gradient-to-r from-blue-600 to-purple-500 text-transparent bg-clip-text drop-shadow-lg">Pranay Verma</span>
               </h1>
               <p className="text-xl text-gray-400 mt-3">Full Stack Developer specializing in building exceptional digital experiences</p>
               <div className="flex items-center mt-3 text-gray-400">
                 <MapPin size={20}/>
                 <span className="ml-2">Mumbai, India</span>
               </div>
               <div className="flex items-center mt-3 space-x-4">
                 <button className="bg-gradient-to-r from-blue-600 to-[#4a8de9] text-white px-4 py-2 rounded-md font-bold">Get in touch</button>
                 <button className="text-white px-4 py-2 rounded-md border border-gray-800 font-bold">view Projects</button>
               </div>
            </div>
            <div className="w-1/2 min-h-[50vh] flex justify-center items-center ml-12 mt-10">
                <div className="w-[45vh] h-[45vh] bg-white rounded-full">
                    <img src="https://avatars.githubusercontent.com/u/173799331?v=4" alt="Pranay Verma" className="w-full h-full rounded-full" />
                </div>
            </div>
          </div> */}
          <div className="w-full min-h-[90vh] bg-[#0c0c14] flex flex-col md:flex-row items-center justify-center px-6 md:px-12">
      {/* Left Section (Text) */}
      <div className="w-full md:w-1/2 min-h-[50vh] flex flex-col justify-center text-center md:text-left">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-300">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-500 text-transparent bg-clip-text drop-shadow-lg">
            Pranay Verma
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mt-3">
          Full Stack Developer specializing in building exceptional digital experiences.
        </p>
        <div className="flex justify-center md:justify-start items-center mt-3 text-gray-400">
          <MapPin size={20} />
          <span className="ml-2">Mumbai, India</span>
        </div>

        {/* Buttons */}
        <div className="flex justify-center md:justify-start items-center mt-4 space-x-4">
          <button onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })} className="bg-gradient-to-r from-blue-600 to-[#4a8de9] text-white px-5 py-2 rounded-md font-bold transition hover:scale-105">
            Get in Touch
          </button>
          <button onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })} className="text-white px-5 py-2 rounded-md border border-gray-800 font-bold transition hover:bg-gray-800">
            View Projects
          </button>
        </div>
      </div>

      {/* Right Section (Image) */}
      <div className="w-full md:w-1/2 flex justify-center items-center mt-8 md:mt-0">
        <div className="w-[35vh] md:w-[45vh] h-[35vh] md:h-[45vh] bg-white rounded-full overflow-hidden">
          <img
            src="https://avatars.githubusercontent.com/u/173799331?v=4"
            alt="Pranay Verma"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
          <About />
          <Projects />
          <Contact />
          <Footer />
        </>
    )
}

export default Home;