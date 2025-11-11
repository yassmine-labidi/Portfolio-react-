import React from "react";
import classes from './Interest.module.css';
import 'animate.css/animate.min.css';

export default function Interest() {
  return (
    <div className={classes.box} id='interest'>
      <span className={classes.head}>CE QUE JE FAIS</span>
      <h2 className={classes.heading}>MES DOMAINES D'EXPERTISE</h2>
      <div className={classes.Interest}>
        <div className={classes.web}>
          <h3>Développement d'Applications</h3>
          <p>
            Je maîtrise le développement d’applications mobiles avec Flutter.  
  J’ai réalisé plusieurs projets Android et iOS, publiés ou en production.  
  Je veille à créer des interfaces modernes, ergonomiques et performantes, tout en respectant les bonnes pratiques de développement.
          </p>
        </div>

        <div className={classes.app}>
          <h3>Développement Web</h3>
          <p>
              Je maîtrise PHP, MySQL, JavaScript, HTML, CSS et React.js.  
  J’ai de l’expérience dans la création d’applications web dynamiques avec des interfaces modernes, 
  un design responsive et une architecture propre.
          </p>
        </div>

        <div className={classes.other}>
          <h3>Compétences Étendues</h3>
          <p>
            PHP, MySQL, GitHub, Node.js, Express.js, React.js, HTML, CSS, JavaScript,
            gestion de base de données, conception responsive, travail collaboratif avec Git,
            et apprentissage continu des nouvelles technologies du web.
         </p>
        </div>
      </div>
    </div>
  );
}
