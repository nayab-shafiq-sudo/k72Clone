import React from 'react'
import card1 from '../images/PJC_SiteK72_project_Thumbnail1_640x290.jpg'
import card2 from '../images/projectThumbnail2.png'
import card3 from '../images/card-WS---K72.ca---Thumbnail.jpg'
import card4 from '../images/card-OKA_thumbnail.jpg'
import card5 from '../images/card-opto_thumbnail2.jpg'
import card6 from '../images/card-CF_thumbnail.jpg'
import card7 from '../images/card-thumbnailimage_shelton.jpg'
import card8 from '../images/card-BEST_site_menu_Thumbnail.jpg'
import card9 from '../images/card-thumbnailimage_atable2.jpg'
import card10 from '../images/card-thumbnailimage_SollioAg.jpg'
import card11 from '../images/card-chalaxeur-thumbnail_img.jpg'
import card12 from '../images/card-Fruite_thumbnail_bbq.jpg'
import card13 from '../images/card-100temps_Thumbnail.jpg'
import card14 from '../images/card-crisis24_behance_1920X1200_cartes.jpg'
import card15 from '../images/card-thumbnailimage_opto.jpg'
import card16 from '../images/card-PME-MTL_Thumbnail.jpg'


import ProjectCard from '../components/projects/ProjectCard'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const ProjectsPg = () => {
  const cardImgs = [{id:1, img1:card1, img2:card2}, {id:2, img1:card3, img2:card4}, {id:3, img1:card5, img2:card6}, {id:4, img1:card7, img2:card8}, {id:5, img1:card9, img2:card10},{id:6, img1:card11, img2:card12},{id:7, img1:card13, img2:card14},{id:8, img1:card15, img2:card16},]

  
  gsap.registerPlugin(ScrollTrigger)
  useGSAP(() => {
    gsap.from(".hero",{
      height: '100px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: '.lol',
        // markers: true,
        start: 'top 100%',
        end: 'top -150%',
        scrub: true
      }
    })
  })



  return (
    <div>
      <div className='pt-[16vw]'>
        <h1 className='uppercase text-[19vw] lg:text-[14vw] font-semibold text-black px-4 mt-[40vh] md:mt-[24vh] lg:mt-0'>projets</h1>

        <div id='cards-container' className='lol lg:-mt-14 p-3'>
          
          {cardImgs.map((elem)=>{
            return  <div key={elem.id} id="cards-row1" className="hero w-full h-[450px] flex flex-col md:flex-row gap-3 mb-3">
                      <ProjectCard image1={elem.img1} image2={elem.img2} />
                    </div>
          })}
          
        </div>
      </div>
    </div>
  )
}



export default ProjectsPg
