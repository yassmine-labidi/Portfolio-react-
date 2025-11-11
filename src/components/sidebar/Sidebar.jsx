import React, { Component } from 'react';
import './Sidebar.css';
import { HashLink as Link } from 'react-router-hash-link';
import { motion } from 'framer-motion';

import logo from '../images/sam.jpg'; 
import github from '../images/github.png';
import instagram from '../images/instagram.png';
import linkedin from '../images/linkedin.png';
import gmail from '../images/gmail.png';

export default function Sidebar() {
  const container = {
    hidden: { opacity: 1, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.3
      }
    }
  };

  // Liste des icônes avec tes liens personnels
  const iconList = [
    {
      component: github,
      href: 'https://github.com/Yassmine-Labidi'
    },
    {
      component: linkedin,
      href: 'https://www.linkedin.com/in/yassmine-labidi' // remplace si nécessaire
    },
    {
      component: instagram,
      href: 'https://www.instagram.com/YassmineLabidi' // remplace si nécessaire
    },
    {
      component: gmail,
      href: 'labidiyassmine793@gmail.com' // remplace avec ton vrai email
    }
  ];

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className='sidebar'>
      <div className='topHashtag'>BI STUDENT</div>

      <h1>
        <Link smooth to='/#start' className='h1_links'>
          Labidi Yassmine
        </Link>
      </h1>

      <motion.div
        animate={{ y: [2, -2] }}
        transition={{ ease: 'linear', duration: 2, repeat: Infinity, repeatType: 'reverse' }}
      >
        <img src={logo} className='my-img' />
      </motion.div>

      <p style={{ color: 'black', fontWeight: 'bold' }} className='gmail'>
        <a
          href='mailto:labidiyassmine793@gmail.com'
          rel='opener noreferrer'
          target='_blank'
          className='fa fa-envelope'
        ></a>
         labidiyassmine793@gmail.com
      </p>

      <ul className='sidebar-nav'>
        <li className='sidebar-nav-items'>
          <Link smooth to='/#projects' className='links'>
            Projets
          </Link>
        </li>
        <li className='sidebar-nav-items'>
          <Link smooth to='/#about' className='links'>
            À propos
          </Link>
        </li>
        <li className='sidebar-nav-items'>
          <Link smooth to='/#interest' className='links'>
            Centres d'intérêt
          </Link>
        </li>
        <li className='sidebar-nav-items'>
          <Link smooth to='/#education' className='links'>
            Éducation
          </Link>
        </li>
      </ul>

      <div>
        <motion.ul className='sidebar-nav' variants={container} initial='hidden' animate='visible'>
          {iconList.map((val, index) => (
            <motion.li key={index} variants={item}>
              <img
                onClick={() => {
                  window.open(val.href, '_blank');
                }}
                src={val.component}
                className='icon-img'
              />
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <div
        style={{
          color: 'black',
          fontWeight: 'bold',
          paddingTop: '20%'
        }}
        className='tagtop'
      >
       
      </div>

    </div>
  );
}
