import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
// eslint-disable-next-line no-unused-vars
import {motion} from 'motion/react'

const ContactUs = () => {

    const onSubmit = async (event) => {
        event.preventDefault();

        const formData = new FormData(event.target);

        // ------- Enter your Web3Forms key below -----
        formData.append("access_key", "--- Enter Web3Forms key ---");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
            });

            const data = await response.json();

            if (data.success) {
            toast.success('Merci ! Vous serez notifié dès le lancement de Chrono Livraison.')
            event.target.reset();
            } else {
            toast.error(data.message || 'Une erreur est survenue. Veuillez réessayer.')
            }
        } catch (error) {
            toast.error(error.message)
        }
        
    }

  return (
    <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ staggerChildren: 0.1 }}
    id='contact-us' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
      <Title title='Rejoignez-nous dès le Lancement' desc="Soyez parmi les premiers à découvrir Chrono Livraison en Côte d'Ivoire. Inscrivez-vous pour être notifié du lancement et bénéficier d'offres exclusives."/>

      <motion.form 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        viewport={{ once: true }}
      onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>

        <div>
            <p className='mb-2 text-sm font-medium'>Votre nom</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                <img src={assets.person_icon} alt="" />
                <input name="name" type="text" placeholder='Entrez votre nom' className='w-full p-3 text-sm outline-none' required/>
            </div>
        </div>

        <div>
            <p className='mb-2 text-sm font-medium'>Email ou Téléphone</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                <img src={assets.email_icon} alt="" />
                <input name="email" type="text" placeholder='Email ou +225 XX XX XX XX' className='w-full p-3 text-sm outline-none' required/>
            </div>
        </div>

        <div className='sm:col-span-2'>
            <p className='mb-2 text-sm font-medium'>Message (optionnel)</p>
            <textarea name="message" rows={8} placeholder='Dites-nous ce que vous attendez de Chrono Livraison...' className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600'/>
        </div>

        <button type="submit" className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all'>
            S'inscrire <img src={assets.arrow_icon} alt="" className='w-4'/>
        </button>

      </motion.form>
    </motion.div>
  )
}

export default ContactUs
