import React from 'react';
import Image from 'next/image';
import { assets, infoList , toolsData} from '@/assets/assets';

const About = () => {
  return (
    <div id='about' className='w-full px-[12%] py-10 scroll-mt-20'>
      {/* Section Title */}
      <h4 className='text-center mb-2 text-lg '>Introduction</h4>
      <h2 className='text-center text-5xl '>About Me</h2>

      <div className='flex w-full flex-col lg:flex-row items-center gap-20 my-20'>
        {/* Profile Image */}
        <div className='w-64 sm:w-80 rounded-3xl max-w-none'>
          <Image src={assets.user_image} alt='user' className='w-full rounded-3xl' />
        </div>

        <div className='flex-1'>
          {/* About Me Text */}
          <p className='mb-10 max-w-2xl'>
            I am a <span className='font-bold text-black'>Full Stack Developer</span> from Bhopal, India, passionate about building scalable web applications. Currently pursuing a <span className='font-bold text-black'>Bachelor of Science in Electronics and Communication</span> at Sagar Institute of Research and Technology (2022-2026), with a primary focus on full-stack development. I am proficient in <span className='font-bold text-black'>JavaScript, TypeScript, Python, React, Next.js, Node.js, Express.js, PostgreSQL, and MongoDB</span>. I have experience with modern tools like <span className='font-bold text-black'>Prisma, NextAuth.js, Docker, Vercel, and Google APIs</span>, and I'm constantly exploring new technologies to enhance my development skills.
          </p>

          {/* Information List (Education, Experience, etc.) */}
          <ul className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
            {infoList.map(({ icon, iconDark, title, description }, index) => (
              <li key={index} className='border-[0.5px] border-gray-300 rounded-xl p-6 cursor-pointer hover:bg-gray-100 hover:-translate-y-1 duration-500 hover:shadow-lg'>
                {/* Icon */}
                <Image src={icon} alt='' className='w-6 mt-3' />
                <div>
                  {/* Title */}
                  <h3 className='font-semibold text-gray-700 my-4'>{title}</h3>
                  {/* Description */}
                  <p className='text-gray-600 text-small'>{description}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Tools Section */}
          <h4 className='my-6 text-gray-700 text-lg font-semibold'>Technologies & Tools I Use</h4>

          <ul className='flex gap-4 mt-4 flex-wrap sm:gap-5'>
            {toolsData.map((tool, index) => (
              <li key={index} className='flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500  hover:shadow-black'>
                <Image src={tool} alt='' className='w-5 sm:w-7' />
              </li>
            ))}
          </ul>

          {/* Additional Skills Section */}
          <div className='mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl'>
            <div className='p-4 bg-gray-50 rounded-lg'>
              <h5 className='font-semibold text-gray-800 mb-2'>Languages</h5>
              <p className='text-sm text-gray-600'>JavaScript, TypeScript, Python, HTML, CSS</p>
            </div>
            
            <div className='p-4 bg-gray-50 rounded-lg'>
              <h5 className='font-semibold text-gray-800 mb-2'>Frameworks & Libraries</h5>
              <p className='text-sm text-gray-600'>React, Next.js, Node.js, Express.js, Tailwind CSS</p>
            </div>
            
            <div className='p-4 bg-gray-50 rounded-lg'>
              <h5 className='font-semibold text-gray-800 mb-2'>Databases & ORMs</h5>
              <p className='text-sm text-gray-600'>MongoDB, PostgreSQL, Prisma, Mongoose</p>
            </div>
            
            <div className='p-4 bg-gray-50 rounded-lg'>
              <h5 className='font-semibold text-gray-800 mb-2'>Tools & Platforms</h5>
              <p className='text-sm text-gray-600'>Git, Docker, Vercel, NextAuth, Google API, UploadThing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

