import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import {motion} from 'motion/react'

const OurWork = () => {

    const workData = [
        {
            title: 'App Client',
            description: 'Application mobile pour commander, suivre vos livraisons en temps réel et communiquer avec les chauffeurs. Disponible sur iOS et Android.',
            // image: assets.work_mobile_app // Image non liée à Chrono livraison
        },
        {
            title: 'Dashboard Admin',
            description: 'Plateforme web de gestion complète : suivi des commandes, gestion des chauffeurs, analytics et statistiques en temps réel.',
            // image: assets.work_dashboard_management // Image non liée à Chrono livraison
        },
        {
            title: 'App Chauffeur',
            description: 'Application dédiée aux chauffeurs pour accepter les commandes, naviguer vers les destinations et scanner les QR codes de validation.',
            // image: assets.work_fitness_app // Image non liée à Chrono livraison
        },
    ]

  return (
    <motion.div 
        initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.1 }}
    id='our-work' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
      <Title title='Notre Écosystème' desc='Trois applications connectées pour une expérience de livraison complète : client, chauffeur et administration.'/>

    <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl'>
        {
            workData.map((work, index)=>(
                <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                key={index} className='hover:scale-102 duration-500 transition-all cursor-pointer'>
                    {/* <img src={work.image} className='w-full rounded-xl' alt="" /> */}
                    <h3 className='mt-3 mb-2 text-lg font-semibold'>{work.title}</h3>
                    <p className='text-sm opacity-60 w-5/6'>{work.description}</p>
                </motion.div>
            ))
        }
    </div>

    </motion.div>
  )
}

export default OurWork
