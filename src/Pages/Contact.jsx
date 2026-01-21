// import { Github, Linkedin, Mail, MapPin } from "lucide-react";

// const Contact = () => {
//     return(
//         <div className="w-full min-h-[90vh] bg-[#0c0c14]">
//             <div className="w-full text-center flex flex-col items-center justify-center">
//                 <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl 
//                    bg-gradient-to-r from-blue-600 to-purple-400 text-transparent bg-clip-text 
//                     leading-normal px-2">Get in touch</h1>
//                 <p className="text-gray-400 text-lg px-2 py-2">Interested in working together? Feel free to reach out!</p>
//             </div>
//             <div className="w-full min-h-[50vh] flex">
//                 <div className="w-[80vh] h-[60vh] border border-gray-900 rounded-md ml-15 mt-10">
//                    <h1 className="text-3xl text-gray-300 font-bold m-4">Contact Information</h1>
//                    <div className="m-4 text-gray-300 flex items-center space-x-2">
//                      <Mail size={20} className="text-blue-600" />
//                      <a href="mailto:pranaysanjayv@gmail.com">pranaysanjayv@gmail.com</a>
//                    </div>
//                    <div className="m-4 text-gray-300 flex items-center space-x-2">
//                      <MapPin size={20} className="text-blue-600" />
//                      <a>Mumbai, India</a>
//                     </div>
//                     <div className="m-4 text-gray-300 text-lg font-bold">
//                         <h1>Connect with me:</h1>
//                          <button className=" mt-4 ml-4">
//                          <a href="https://www.linkedin.com/in/pranay-verma-2a69392ba/" className="hover:text-[#60a5fa]">
//                             <Linkedin size={24} />
//                         </a>
//                          </button> 
                        
//                          <button className=" ml-4"> 
//                             <a href="https://github.com/Pranay2638" className="hover:text-[#60a5fa]">
//                                <Github size={24} />
//                            </a> 
//                         </button>
//                     </div>
//                 </div>
//                 <div className="w-[80vh] h-[60vh] border border-gray-900 rounded-md ml-20 mt-10">
//                 <form className="space-y-4 m-8">
//                     <div className="grid sm:grid-cols-2 gap-4">
//                     <div className="space-y-2"> 
//                     <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
//                     <input
//                     id="name"
//                     placeholder="Your name"
//                     className="flex h-10 w-full rounded-md border border-gray-600 bg-[#07070c] px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     </div>
//                     <div className="space-y-2">
//                     <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
//                     <input
//                      id="email"
//                      type="email"
//                      placeholder="Your email"
//                      className="flex h-10 w-full rounded-md border border-gray-600 bg-[#07070c] px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                    </div>
//                    </div>
//                    <div className="space-y-2">
//                    <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
//                    <input
//                     id="subject"
//                     placeholder="Subject"
//                     className="flex h-10 w-full rounded-md border border-gray-600 bg-[#07070c] px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     </div>
//                     <div className="space-y-2">
//                     <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
//                     <textarea
//                     id="message"
//                     placeholder="Your message"
//                     className="flex min-h-[120px] w-full rounded-md border border-gray-600 bg-[#07070c] px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                    </div>
//                    <button
//                    type="submit"
//                    className="w-full relative overflow-hidden group rounded-md bg-blue-600 py-2 text-white font-medium transition-all duration-300 hover:bg-blue-700"
//                  >
//                   <span className="relative z-10">Send Message</span>
//                   <span className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
//                   </button>
//                 </form>

//                 </div>
//             </div>
//         </div>
//     )
// }
// export default Contact;
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <div id="contact" className="w-full min-h-[90vh] bg-[#0c0c14] flex flex-col items-center py-10 px-6">
      {/* Header Section */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-400 text-transparent bg-clip-text">
          Get in Touch
        </h1>
        <p className="text-gray-400 text-lg mt-2">
          Interested in working together? Feel free to reach out!
        </p>
      </div>

      {/* Contact Section */}
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8 mt-10">
        {/* Contact Info Box */}
        <div className="w-full md:w-[40%] border border-gray-900 rounded-md p-6">
          <h2 className="text-3xl text-gray-300 font-bold">Contact Information</h2>
          <div className="mt-4 text-gray-300 space-y-3">
            <div className="flex items-center space-x-2">
              <Mail size={20} className="text-blue-600" />
              <a href="mailto:pranaysanjayv@gmail.com" className="hover:text-blue-500">
                pranaysanjayv@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin size={20} className="text-blue-600" />
              <span>Mumbai, India</span>
            </div>
            <div className="text-lg font-bold mt-4">
              <h3>Connect with me:</h3>
              <div className="flex items-center space-x-4 mt-3">
                <a href="https://www.linkedin.com/in/pranay-verma-2a69392ba/" className="hover:text-[#60a5fa]">
                  <Linkedin size={28} />
                </a>
                <a href="https://github.com/Pranay2638" className="hover:text-[#60a5fa]">
                  <Github size={28} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="w-full md:w-[45%] border border-gray-900 rounded-md p-6">
          <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                <input
                  id="name"
                  placeholder="Your name"
                  className="input-field"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Your email"
                  className="input-field"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
              <input
                id="subject"
                placeholder="Subject"
                className="input-field"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
              <textarea
                id="message"
                placeholder="Your message"
                className="input-field h-28"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-blue-600 py-2 text-white font-medium transition hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
