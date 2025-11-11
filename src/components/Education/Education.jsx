import React, { Component } from 'react';
import classes from './Education.module.css';
// import ScrollAnimation from 'react-animate-on-scroll';
import 'animate.css/animate.min.css';
import { MdSchool } from 'react-icons/md';
import { FaSchool } from 'react-icons/fa';

class Education extends Component {
  render() {
    return (
      <div className={classes.box} id='education'>
        {/* Titre principal de la section */}
        <span className={classes.head}>MON PARCOURS</span>

        <section className={classes.container}>
          <div>
            <div className={classes.row}>
              <div className={classes.row_md_12}>
                <div className={classes.timeline_centered}>

                 

                  {/* ÉTUDES UNIVERSITAIRES */}
                  <article className={classes.timeline_entry}>
                    <div className={classes.timeline_icon}>
                      <MdSchool />
                    </div>
                    <div className={classes.label}>
                      <h2>Licence en Informatique de Gestion <span>2025/2026</span></h2>
                      <div className={classes.description}>
                        Actuellement je suis étudiante en 3éme année licence en informatique de gestion spécialite BI à <a href='http://www.isgbz.rnu.tn/'>ISGB</a>
                      </div>
                    </div>
                  </article>

                  {/* ÉDUCATION SECONDAIRE */}
                  <article className={classes.timeline_entry}>
                    <div className={`${classes.timeline_icon} ${classes.timeline_icon_2}`}>
                      <FaSchool />
                    </div>
                    <div className={classes.label}>
                      <h2>Éducation Secondaire <span>2022/2023</span></h2>
                      <div className={classes.description}>
                        J'ai obtenu mon baccalauréat en informatique avec mention Bien au Lycée Beji Masoudi à El Krib.
                      </div>
                    </div>
                  </article>

                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    );
  }
}

export default Education;
