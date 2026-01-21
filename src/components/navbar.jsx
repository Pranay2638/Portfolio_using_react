import React from "react";
import { useState } from "react";
import { Github, Twitter , Linkedin, Menu, X} from "lucide-react";
import "../App.css"


// const Navbar = () => {
//     return(
//         <>
//           <div class="w-full min-h-[10vh] bg-[#0c0c14] flex items-center border-b-2 border-gray-800">
//               <h1 className="text-2xl font-bold ml-8 text-gray-300">Portfolio</h1>
//             <div className="flex items-center justify-center w-full space-x-4 text-gray-300">
//                <a href="#home" className="ml-4 text-l hover:text-[#60a5fa]">Home</a>
//                <a href="#about" className="ml-4 text-l hover:text-[#60a5fa]">About</a>
//                <a href="#projects" className="ml-4 text-l hover:text-[#60a5fa]">Projects</a>
//                <a href="#contact" className="ml-4 text-l hover:text-[#60a5fa]">Contacts</a>
//             </div>
//             <div className="flex items-center justify-center mr-5 text-gray-300">
//                 <a href="https://github.com/Pranay2638" className="ml-4 mr-4 hover:text-[#60a5fa]">
//                  <Github size={20} />
//                </a> 
//                <a href="https://x.com/Pranay2638" className="ml-4 text-xl mr-4 hover:text-[#60a5fa]">
//                   <Twitter size={20} />
//                </a>
//                <a href="https://www.linkedin.com/in/pranay-verma-2a69392ba/" className="ml-4 text-xl mr-4 hover:text-[#60a5fa]">
//                   <Linkedin size={20} />
//                </a>
//             </div>
//           </div>
//         </>
//     )
// }




const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="w-full min-h-[10vh] bg-[#0c0c14] flex items-center justify-between border-b-2 border-gray-800 px-6 md:px-8">
            {/* Logo */}
            <h1 className="text-2xl font-bold text-gray-300">Portfolio</h1>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-6 text-gray-300">
                <a href="#home" className="text-lg hover:text-[#60a5fa]">Home</a>
                <a href="#about" className="text-lg hover:text-[#60a5fa]">About</a>
                <a href="#projects" className="text-lg hover:text-[#60a5fa]">Projects</a>
                <a href="#contact" className="text-lg hover:text-[#60a5fa]">Contacts</a>
            </nav>

            {/* Social Icons */}
            <div className="hidden md:flex items-center space-x-4 text-gray-300">
                <a href="https://github.com/Pranay2638" className="hover:text-[#60a5fa]">
                    <Github size={20} />
                </a>
                <a href="https://x.com/Pranay2638" className="hover:text-[#60a5fa]">
                    <Twitter size={20} />
                </a>
                <a href="https://www.linkedin.com/in/pranay-verma-2a69392ba/" className="hover:text-[#60a5fa]">
                    <Linkedin size={20} />
                </a>
            </div>
            

            {/* Hamburger Button (Visible on Mobile) */}
            <button 
                className="md:hidden text-gray-300 focus:outline-none"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Mobile Menu */}
            <div className={`absolute top-[10vh] left-0 w-full bg-[#0c0c14] flex flex-col items-center space-y-6 py-6 transition-transform duration-300 ease-in-out ${
                menuOpen ? "translate-y-0" : "-translate-y-[100vh]"
            } md:hidden border-b-2 border-gray-800`}
            >
                <a href="#home" className="text-lg text-gray-300 hover:text-[#60a5fa]" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#about" className="text-lg text-gray-300 hover:text-[#60a5fa]" onClick={() => setMenuOpen(false)}>About</a>
                <a href="#projects" className="text-lg text-gray-300 hover:text-[#60a5fa]" onClick={() => setMenuOpen(false)}>Projects</a>
                <a href="#contact" className="text-lg text-gray-300 hover:text-[#60a5fa]" onClick={() => setMenuOpen(false)}>Contacts</a>

                {/* Mobile Social Icons */}
                <div className="flex items-center space-x-6 text-gray-300">
                    <a href="https://github.com/Pranay2638" className="hover:text-[#60a5fa]">
                        <Github size={24} />
                    </a>
                    <a href="https://x.com/Pranay2638" className="hover:text-[#60a5fa]">
                        <Twitter size={24} />
                    </a>
                    <a href="https://www.linkedin.com/in/pranay-verma-2a69392ba/" className="hover:text-[#60a5fa]">
                        <Linkedin size={24} />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;


// export default Navbar;

