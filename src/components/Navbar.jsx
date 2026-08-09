import React, { useState } from 'react';
// Importing Feather Icons (fi)
import { 
  FiFolder, 
  FiChevronDown, 
  FiHome, 
  FiUser, 
  FiBriefcase, 
  FiMail, 
  FiMenu, 
  FiX 
} from 'react-icons/fi';

// Importing FontAwesome Icons (fa)
import { 
  FaCode, 
  FaLayerGroup,   
  FaCheck , 
  FaGraduationCap,
} from 'react-icons/fa';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProjectDropdownOpen, setIsProjectDropdownOpen] = useState(false);

  // Sample projects list
//   const projects = [
//     { id: 1, name: 'E-Commerce Redesign', icon: <FaCode className="text-blue-500" /> },
//     { id: 2, name: 'SaaS Mobile App', icon: <FaRocket className="text-purple-500" /> },
//     { id: 3, name: 'Design System v2', icon: <FaLayerGroup className="text-emerald-500" /> },
//   ];

//   const [selectedProject, setSelectedProject] = useState(projects[0]);

  return (
    <nav className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Brand Logo & Project Selector */}
          <div className="flex items-center space-x-6">
            {/* Brand Logo */}
            <a href="#" className="flex items-center space-x-2 font-bold text-xl text-indigo-400">
              <FaCode  className="text-2xl text-indigo-500" />
              <span>Nafis Rashdi </span>
            </a>
          </div>

          {/* Center/Right: Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <a href="#home" className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
              <FiHome className="text-base" />
              <span>Home</span>
            </a>
            <a href="#projects" className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
              <FiBriefcase className="text-base" />
              <span>Projects</span>
            </a>
            <a href="#about" className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
              <FiUser className="text-base" />
              <span>About</span>
            </a>
            <a href="#contact" className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
              <FiMail className="text-base" />
              <span>Contact</span>
            </a>

          </div>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center">
            <a href="#contact"className="bg-indigo-600 cursor-pointer hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors shadow-sm">
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isMobileMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900 px-4 pt-2 pb-4 space-y-1">
          <a href="#home" className="flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">
            <FiHome />
            <span>Home</span>
          </a>
          <a href="#projects" className="flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">
            <FiBriefcase />
            <span>Projects</span>
          </a>
          <a href="#about" className="flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">
            <FiUser />
            <span>About</span>
          </a>
          <a href="#contact" className="flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">
            <FiMail />
            <span>Contact</span>
          </a>
          
          <div 
          className="pt-2">
            <a href="#contact" className="w-full cursor-pointer bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2 rounded-lg transition-colors">
              Hire Me 
            </a>
          </div>
        </div>  
      )}
    </nav>
  );
};

export default Navbar;