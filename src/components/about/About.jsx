import React, { Component } from 'react';
import classes from './About.module.css';
import 'animate.css/animate.min.css';

class About extends Component {
  render() {
    return (
      <div className={classes.box} id='about'>
        {/* Titre principal de la section */}
        <span className={classes.head}>À PROPOS DE MOI</span>
        {/* Sous-titre */}
        <h2 className={classes.heading}>Qui suis-je ?</h2>
        <div className={classes.About}>
          <p>
            Bonjour ! Je m'appelle <b>Labidi Yassmine</b>. Je suis une développeuse passionnée,
            avec de l'expérience en <b>développement frontend</b> et <b>applications mobiles</b>,
            complétée par des compétences backend. Je suis très intéressée par le développement de
            nouvelles choses qui m’enthousiasment beaucoup. 🙂
          </p>
          <p className={classes.br}>
            J'adore explorer de nouvelles technologies et être dans la pratique. J'aime rester
            à jour avec les dernières tendances. J'essaie de rendre chaque ligne de code que j'écris
            plus lisible, accessible et modulaire. Mon esprit de résolution de problèmes et mon
            profil GitHub actif démontrent mon engagement envers un code innovant et collaboratif.
          </p>
        </div>
      </div>
    );
  }
}

export default About;
