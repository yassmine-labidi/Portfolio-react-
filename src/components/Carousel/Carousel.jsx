import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import classes from './Carousel.module.css';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import 'animate.css/animate.min.css';
import { GoProject } from 'react-icons/go';
import { FaArrowCircleDown } from 'react-icons/fa';
import Hello from '../images/Hello.jpg';
import Pencil from '../images/Pencil.jpg';
import { motion } from 'framer-motion';

export default function CarouselImage() {
  return (
    <div id='start'>
      <Carousel
        dynamicHeight
        infiniteLoop={true}
        interval={6000} // changement automatique toutes les 6 secondes
        useKeyboardArrows={true} // navigation avec flèches clavier
        transitionTime={1700} // temps de transition
        emulateTouch
        showArrows={false}
        autoPlay
        showStatus={false}
        showThumbs={false}
      >
        {/* Première slide */}
        <div>
          <img className={classes.image} src={Hello} alt='Photo de Yassmine' />
          <div className={classes.h1}>
            Bonjour, je suis <b>Labidi Yassmine</b>
            <motion.h1
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.2, 1] }} // effet rebond
              transition={{ duration: 3.3, repeat: Infinity }} // durée et répétition
              whileHover={{ scale: 1.1 }} // effet au survol
            >
              <a
                href='/CV_LabidiYassmine.pdf'
                rel='opener noreferrer'
                target='_blank'
              >
                VOIR MON CV <FaArrowCircleDown />
              </a>
            </motion.h1>
          </div>
        </div>

        {/* Deuxième slide */}
        <div>
          <img className={classes.image} src={Pencil} alt='Travail de Yassmine' />
          <div className={classes.h2}>
            <h1>J'aime créer</h1>
            <h1>DES PROJETS !!</h1>

            {/* Lien vers projets Web */}
            <a
              href='https://github.com/Yassmine-Labidi?tab=repositories'
              rel='opener noreferrer'
              target='_blank'
            >
              VOIR MES PROJETS WEB <GoProject />
            </a>

            {/* Lien vers projets mobiles */}
            <div className={classes.secondButton}>
              <a
                href='https://github.com/yassmine-labidi/App_carnet_contact'
                rel='opener noreferrer'
                target='_blank'
              >
                VOIR UN EXEMPLE DE PROJET MOBILE <GoProject />
              </a>
            </div>
          </div>
        </div>
      </Carousel>
    </div>
  );
}
