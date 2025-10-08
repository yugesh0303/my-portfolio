import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'
const About = () => {
  return (
    <motion.div
    initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      id='About'
      className='py-20 bg-dark-200'>
        <div className='container mx-0 px-6'> 
      {/* Section Title */}
      <h2 className='text-3xl font-bold text-center mb-4'>About <span className='text-purple'>Me</span></h2>
       <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16 '> Get to know more about my background and passion </p>
      {/* image and text container */}
        <div className='flex flex-col md:flex-row items-center md:items-start md:space-x-12'>
            {/* Image */}
            <div className='md:w-1/2 rounded-2xl overflow-hidden'>
            <motion.img
    initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      viewport={{ once: false,amount:0.3 }}
        className='w-full h-full object-cover'
            src={assets.profileImg} alt="profile"/>
            
            </div>
            {/* Text Content */}

            <motion.div
            initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      viewport={{ once: false,amount:0.3 }} className='md:w-1/2 '>
         <div className='rounded-2xl p-8'>
          <h3 className='text-2xl font-semibold mb-6'> My Journey</h3>
          <p className='text-gray-300 mb-6'>I’ve built and worked on several full-stack projects, combining creative front-end designs with powerful back-end functionality. I enjoy turning ideas into real applications using technologies like React, Node.js, Express, MongoDB, and more — always aiming for clean, efficient, and user-friendly solutions.</p>
         <p className='text-gray-300 mb-6'>
          For the past 9 months, I’ve been working as a SharePoint Developer, gaining hands-on experience in SPFx web parts, PnPJS, and SharePoint integration. I’m highly passionate about coding, learning new technologies, and building projects that challenge me to think differently and improve my development skills every day  
         </p>
           {/*cards*/}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
           {
            aboutInfo.map((data, index)=>(
                <div key={index} className='bg-dark-300 p-6 rounded-2xl transition-transform
                duration-300 hover:-translate-y-2
                cursor-pointer'>
                <div className='text-purple'>
                <data.icon size={30} />

                 </div>
                 <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
                 <p className='text-gra-400'>{data.description}</p>

                    </div>
                 ) )
           }


         </div>
         </div>

         </motion.div>
        </div>
        </div>
    </motion.div>
  )
}

export default About