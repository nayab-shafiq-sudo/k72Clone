import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { useRef } from "react"
import  img1  from '../images/Carl_480x640.jpg'
import  img2  from '../images/ChantalG_480x640.jpg'
import  img3  from '../images/joel_480X640_3.jpg'
import  img4  from '../images/MEGGIE_480X640_2.jpg'
import  img5  from '../images/Michele_480X640.jpg'
import  img6  from '../images/Olivier_480x640.jpg'
import  img7  from '../images/MEL_480X640.jpg'
import  img8  from '../images/CAMILLE_480X640_2.jpg'
import  img9  from '../images/PLP2_640x960.jpg'
import  img10  from '../images/SebR_640X960.jpg'
import  img11  from '../images/Isa_640X960.jpg'
import Row from "../components/agencyCom/Row"
import { useState } from "react"


const AgencyPg = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imgDivRef = useRef(null)
  const imgRef = useRef(null)

  const rowConatiner = useRef(null)
  const rowImg = useRef(null)

  const [activindex, setactivIndex] = useState(null)

  const imgArr = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
    img11,

  ];

  useGSAP(()=>{
      if (window.innerWidth < 1024) return;
      gsap.to(imgDivRef.current,{
      scrollTrigger: {
        trigger : imgDivRef.current,
        // markers: true,
        start: 'top 24%',
        end: 'top -135%',
        scrub: true,
        pin: true,
        pinSpacing: false,
        onUpdate: (e) => {
          let imgIdx 
          if (e.progress < 1){
            imgIdx = Math.floor(e.progress*imgArr.length)
          }else {
            imgIdx = imgArr.length -1
          }
          imgRef.current.src = imgArr[imgIdx]
        }
      }
    })
     ScrollTrigger.create({
    trigger: rowConatiner.current,
    start: "top top",
    end: "bottom bottom",
    pin: rowImg.current,
    pinSpacing: false,
    // markers: true,
    });
  })

  const teamMembers = [
  {
    employeeId: 1,
    name: "Carl Godbout",
    designation: "Business Lead",
  },
  {
    employeeId: 2,
    name: "Camille Brière",
    designation: "Copywriter",
  },
  {
    employeeId: 3,
    name: "Stéphanie Brunelle",
    designation: "Account Manager",
  },
  {
    employeeId: 4,
    name: "Pierre-Luc Paiement",
    designation: "EVP & Managing Director",
  },
  {
    employeeId: 5,
    name: "Mélanie Laviolette",
    designation: "Art Director",
  },
  {
    employeeId: 6,
    name: "Michèle Riendeau",
    designation: "Director of Strategy",
  },
  {
    employeeId: 7,
    name: "Meggie Lavoie",
    designation: "Account Director",
  },
  {
    employeeId: 8,
    name: "Alex Sauvageau",
    designation: "Art Director",
  },
  {
    employeeId: 9,
    name: "Philippe Perreault",
    designation: "Account Manager",
  },
  {
    employeeId: 10,
    name: "Béatrice Roussin",
    designation: "Strategist",
  },
  {
    employeeId: 11,
    name: "Lou Gravel-Jean",
    designation: "Account Manager",
  },  
  ];


  return (
    <>

      <div>
        <div ref={imgDivRef} className='absolute top-[20%] left-[25%] md:top-[22%] md:left-[32%] w-[23vw] h-[32vw] lg:w-[14vw] lg:h-[20vw] rounded-4xl overflow-hidden'>
            <img ref={imgRef} className='w-full h-full object-cover' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="image" />
        </div>
        <div className='relative mt-[30vh] lg:mt-[50vh]'>
            <h1 className='text-[20vw] lg:text-[17vw] overflow-hidden tracking-widest text-black font-semibold uppercase text-center font-oswald leading-none'>Soixan7e <br />Douze</h1>
        </div>
        <div className='relative md:w-[100%] lg:w-[55%] px-4 lg:ml-auto mt-8 lg:mr-8'>
            <p className='text-2xl lg:text-4xl font-bold lg:font-semibold leading-none md:leading-tight [text-indent:40%]'>Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
        </div>
        <div className="w-full ">

            <div className="flex pt-[10vh] lg:pt-[25vh] px-4">
              <div className="text-xl font-medium w-1/2 lg:w-1/4 pe-6 lg:text-end">Expertise</div>
              <div className="w-1/2 lg:w-1/4 lg:flex items-center justify-end pe-6">
                <ul>
                  <li className="text-xl font-medium">Stratégie</li>
                  <li className="text-xl font-medium">Publicité</li>
                  <li className="text-xl font-medium">Branding</li>
                  <li className="text-xl font-medium">Design</li>
                  <li className="text-xl font-medium">Contenu</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-start justify-center gap-8 md:gap-16 lg:gap-22 px-4 lg:px-[10vw] py-[10vh] lg:py-[20vh]">
              <div className="text-xl font-medium lg:w-1/3">Nos projets_ naissent dans l’humilité, grandissent dans la curiosité et vivent grâce à la créativité sous toutes ses formes.</div>
              <div className="text-xl font-medium lg:w-1/3">Notre création_ bouillonne dans un environnement où le talent a le goût d’exploser. Où on se sent libre d’être la meilleure version de soi-même.</div>
              <div className="text-xl font-medium lg:w-1/3">Notre culture_ c’est l’ouverture aux autres. Point. Tout l’équipage participe à bâtir une agence dont on est fiers. </div>
            </div>
        </div>
      </div>

      <div ref={rowConatiner} onMouseLeave={()=>(setactivIndex(null))} className="relative row-conatiner mb-4">
        <div ref={rowImg} className={`pointer-events-none absolute left-1/3 top-10 -translate-x-1/4 -translate-y-1/2 w-[22vw] h-[82vh] z-50 overflow-hidden rounded-2xl ${activindex !== null ? 'opacity-100' : 'opacity-0'} `}>
          {activindex !==null && (
            <img className="w-full h-full object-cover" src={imgArr[activindex]} alt="" />
          )}
        </div>
        {teamMembers.map((employee, idx)=>{
          return (
            <div key={employee.employeeId} onMouseEnter={()=> setactivIndex(employee.employeeId-1)}>
              <Row employeeData={employee} isLast={idx === teamMembers.length -1} /></div>
          )
        })}
      </div>



      {/* <footer className="fixed bottom-0 left-0 w-full h-[250px] bg-red-200 -z-10">
        <div className="footer-wrapper">
          <div className="flex items-center justify-center text-5xl uppercase font-bold"><h1>footer</h1></div>
          <div><p className="text-center font-semibold">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta totam quam in beatae nihil. Error explicabo totam veritatis. Ex omnis dolor soluta est quam!</p></div>
        </div>
      </footer> */}


    </>  
  )
}

export default AgencyPg
