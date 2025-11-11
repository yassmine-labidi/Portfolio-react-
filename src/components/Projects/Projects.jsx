import React from 'react';
import 'animate.css/animate.min.css';
import Tilt from 'react-parallax-tilt';
// import ScrollAnimation from 'react-animate-on-scroll';

import classes from './Projects.module.css';
import flutter from '../images/flutter.png';
import carnetcontact from '../images/carnetcontact.png';
import github from '../images/github.png';
import dev from '../images/dev.png';

// Web projects
const webItem = [
  {
    title: 'DevTrail',
    techStack: 'Technology used: HTML5, CSS, JS,PHP',
    image: dev,
    color: '#E5E483',
    githubLink: 'https://github.com/yassmine-labidi/DevTrail'
  },
  {
   
    title: 'Carnet De Contact',
    techStack: 'Tech Stack:Java,json',
    image: carnetcontact,
    color: '#0FFFFF',
    githubLink: 'https://github.com/yassmine-labidi/AppContactjava'
  },
  
];

const androidAppItems = [
  {
    title: 'Application Carnet De Contact',
    techStack: 'Tech Stack: Flutter',
    
    image: flutter,
    color: '#CBD18F',
    githubLink:
      'https://github.com/yassmine-labidi/App_carnet_contact'
  },
  
];

export default function Projects() {
  const getProjectCard = (cardItem) => {
    return (
      <Tilt perspective={900} glareEnable={true} glareMaxOpacity={0.45}>
        <li style={{ backgroundColor: cardItem.color, borderRadius: '21px' }}>
          <a href={cardItem.link} className={classes.card} target='_blank'>
            <img src={cardItem.image} className={classes.card__image} alt='' />
          </a>
          <div
            onClick={() => {
              if (cardItem?.githubLink) window.open(cardItem?.githubLink, '_blank');
            }}
            className={classes.card__title__container}
          >
            <h3 className={classes.card__title}>{cardItem.title}</h3>
            {cardItem?.githubLink && <img src={github} className={classes.card__title__img} />}
          </div>
        </li>
      </Tilt>
    );
  };

  return (
    <div className={classes.box} id='projects'>
      <span className={classes.head}>MY WORK</span>
      <h2 className={classes.heading}>WEB APP PROJECTS</h2>
      <ul className={classes.cards}>
        {webItem.map((item) => {
          return getProjectCard(item);
        })}
      </ul>
      <h2 className={classes.heading}>MOBILE APP PROJECTS</h2>
      <ul className={classes.cards}>
        {androidAppItems.map((item) => {
          return getProjectCard(item);
        })}
      </ul>
      {/* </ScrollAnimation> */}
    </div>
  );
}
