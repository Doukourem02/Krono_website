import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import {motion} from 'motion/react'

const Services = () => {

    const servicesData = [
        {
          title: 'Suivi en Temps Réel',
          description: "Suivez votre livraison en direct sur la carte. Géolocalisation précise du chauffeur et estimation du temps d'arrivée.",
          icon: assets.tracking_icon
        },
        {
          title: 'Application Mobile',
          description: 'Commandez, suivez et payez directement depuis votre smartphone. Interface intuitive et sécurisée.',
          icon: assets.mobile_app_icon
        },
        {
            title: 'Communication Directe',
            description: 'Chattez en temps réel avec votre chauffeur. Coordonnez la livraison et restez informé à chaque étape.',
            icon: assets.chat_icon,
        },
        {
            title: 'Paiement Flexible',
            description: 'Paiement par Orange Money, Wave, Cash ou paiement différé. Choisissez la méthode qui vous convient.',
            icon: assets.payment_icon,
        },
    ]

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.1 }}
      
    id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
        
        <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden'/>

    <Title title='Pourquoi Choisir Chrono Livraison ?' desc="Une expérience de livraison moderne, transparente et connectée. Tout ce dont vous avez besoin pour vos envois en Côte d'Ivoire."/>

    <div className='flex flex-col md:grid grid-cols-2'>
        {servicesData.map((service, index)=>(
            <ServiceCard key={index} service={service} index={index}/>
        ))}
    </div>

    </motion.div>
  )
}

export default Services
