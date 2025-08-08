import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Work = () => {
  return (
    <div id='work' className='w-full px-[8%] py-10 scroll-mt-20'>
      <h4 className='text-center mb-2 text-lg '>My Portfolio</h4>
      <h2 className='text-center text-5xl '>My Latest Work</h2>

      <p className='text-center max-w-2xl mx-auto mt-5 mb-12'>
        Welcome to my web development portfolio! Explore a collection of my projects showcasing my expertise in full-stack development.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {workData.map((project, index) => (
          <div 
            key={index} 
            className="relative p-6 rounded-lg bg-cover bg-center text-white shadow-lg hover:shadow-xl transition duration-300 min-h-[400px]"
            style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url(${project.bgImage})` }}
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-3">{project.title}</h2>
                <p className="text-sm mb-4 leading-relaxed">{project.description}</p>
                {project.tech && (
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-blue-300">Tech Stack:</span>
                    <p className="text-xs text-gray-200 mt-1">{project.tech}</p>
                  </div>
                )}
              </div>
              
              <div className="flex gap-3 flex-wrap">
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm transition-colors"
                >
                  Live Demo
                  <Image src={assets.send_icon} alt="external link" width={16} height={16} />
                </a>
                
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm transition-colors"
                  >
                    GitHub
                    <Image src={assets.github_icon} alt="github" width={16} height={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Projects Section */}
      <div className="mt-12 text-center">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">More Projects</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Explore more of my projects and contributions on GitHub. I have contributed to various personal and collaborative projects covering full-stack web development, real-time applications, and developer tooling.
          </p>
          <a 
            href="https://github.com/blazebomb" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            View All Projects on GitHub
            <Image src={assets.github_icon} alt="github" width={20} height={20} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default Work
