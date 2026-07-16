import React, { useContext, useRef } from "react";
import thumbnail1 from "../../images/PJC_SiteK72_project_Thumbnail1_640x290.jpg";
import thumbnail2 from "../../images/projectThumbnail2.png";
import blankThubnail from "../../images/blank_copie_2.jpg";
import blankhumanthumbnail from "../../images/blankMEGGIE_640X290_2.jpg";
import thumbnailgif from "../../images/thumnailvideo.gif";
import thumbnaibiatgif from "../../images/mxj_files-boat-26855_512.gif";
import thubnail3 from "../../images/K72_article_ChatGPT_blogue.jpg";
import thumbnailhand from "../../images/hand50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png";
import { useLocation } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { NavbarContext } from "../../context/NavContext";

const NavMenu = () => {


    const fullNavlinkRef = useRef(null)
    const fullScreenNavRef = useRef(null)

    const [navopen, setnavOpen] = useContext(NavbarContext)
    

    function gsapAnimation() {
        const tl = gsap.timeline()
        tl.to('.fullscreennav', {
            display: 'block'
        })
        tl.to('.stairing', {
            delay: 0.2,
            height: '100%',
            stagger: {
                amount: -0.3
            }
        })
        tl.to('.fulNavNavbar', {
            opacity: 1
        })
        tl.to('.navlink-parent', {
            opacity: 1,
            rotateX: 0,
            stagger: {
                amount: 0.3
            }
        })
	    tl.to('.footer',{
            opacity: 1
        })
    }

    function gsapAnimationReverse() {
        const tl = gsap.timeline()
        tl.to('.footer',{
            opacity: 0
        })
        tl.to('.navlink-parent', {
            opacity: 0,
            rotateX: 90,
            stagger: {
                amount: 0.1
            }
        })
        tl.to('.fulNavNavbar', {
            opacity: 0
        })
        tl.to('.stairing', {
            height: 0,
            stagger: {
                amount: 0.1
            }
        })
        
        tl.to('.fullscreennav', {
            display: 'none',
        })
    }
    

    useGSAP(function () {
        if (navopen) {

            gsapAnimation()
        } else {

            gsapAnimationReverse()

        }
    }, [navopen])
    
  return (
      
    <div ref={fullScreenNavRef} id="fullscreennav" className="fullscreennav hidden z-50 navmenu overflow-hidden w-full h-full absolute top-0 left-0 text-white">

        <div id="stairs-animation" className="h-screen w-full fixed ">
            <div className="flex w-full h-full ">
                <div className="stairing bg-black w-1/6 h-full "></div>
                <div className="stairing bg-black w-1/6 h-full "></div>
                <div className="stairing bg-black w-1/6 h-full "></div>
                <div className="stairing bg-black w-1/6 h-full "></div>
                <div className="stairing bg-black w-1/6 h-full "></div>
                <div className="stairing bg-black w-1/6 h-full "></div>
            </div>
        </div>

        <div ref={fullNavlinkRef} className="relative">
            <div className="fulNavNavbar flex w-full justify-between items-start px-3 pt-3">

                    <div className="flex">

                        <a href="/">
                            <svg
                            className="cursor-pointer"
                            xmlns="http://www.w3.org/2000/svg"
                            width="110"
                            height="44"
                            viewBox="0 0 103 44"
                            >
                            <path
                                fill= 'white'
                                fillRule="evenodd"
                                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                            ></path>
                            </svg>
                        </a>
                        <div className="c-menu_langswitcher text-white flex items-start justify-center ml-3">
                                <span className="font-oswald font-semibold">FR</span>&nbsp;&nbsp;/&nbsp;&nbsp;<a href="/" className="font-oswald font-semibold text-slate-600">EN</a>
                        </div>
                    </div>

                    <div onClick={()=>{setnavOpen(false)}} className="group relative h-30 w-30 cursor-pointer active:scale-95 ">
                        <div className="h-42 w-0.5 -rotate-45 origin-top absolute bg-white group-hover:bg-[#d3fd50]"></div>
                        <div className="h-46 w-0.5 rotate-45 origin-top absolute right-0 bg-white group-hover:bg-[#d3fd50]"></div>
                    </div>

            </div>

            <div className="Navlink-container lg:-mt-4 mt-25 md:mt-50 ">
                <div className="navlink-parent origin-top relative border-t-1 border-slate-300 py-1">
                    <h2 className="uppercase text-8xl font-oswald font-normal text-center">
                    projects
                    </h2>

                    <div className="navlink absolute flex top-0 text-black bg-[#d3fd50] py-1">
                    <div className="animatin-x flex items-center">
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour tout voir
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnail1}
                        alt="thumbnail"
                        />
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour tout voir
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnail2}
                        alt="thumbnail"
                        />
                    </div>
                    <div className="animatin-x flex items-center">
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour tout voir
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnail1}
                        alt="thumbnail"
                        />
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour tout voir
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnail2}
                        alt="thumbnail"
                        />
                    </div>
                    </div>
                </div>

                <div className="navlink-parent origin-top relative border-t-1 border-slate-300 py-1">
                    <h2 className="uppercase text-8xl font-oswald font-normal text-center">
                    agency
                    </h2>

                    <div className="navlink absolute flex top-0 text-black bg-[#d3fd50] py-1">
                    <div className="animatin-x flex items-center">
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour tout savoir
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnailgif}
                        alt="thumbnail"
                        />
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour tout savoir
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={blankhumanthumbnail}
                        alt="thumbnail"
                        />
                    </div>
                    <div className="animatin-x flex items-center">
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour tout savoir
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnailgif}
                        alt="thumbnail"
                        />
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour tout savoir
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={blankhumanthumbnail}
                        alt="thumbnail"
                        />
                    </div>
                    </div>
                </div>

                <div className="navlink-parent origin-top relative border-t-1 border-slate-300 py-1">
                    <h2 className="uppercase text-8xl font-oswald font-normal text-center">
                    contact
                    </h2>

                    <div className="navlink absolute flex top-0 text-black bg-[#d3fd50] py-1">
                    <div className="animatin-x flex items-center">
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour envoyer un fax
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={blankThubnail}
                        alt="thumbnail"
                        />
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour envoyer un fax
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnaibiatgif}
                        alt="thumbnail"
                        />
                    </div>
                    <div className="animatin-x flex items-center">
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour envoyer un fax
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={blankThubnail}
                        alt="thumbnail"
                        />
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Pour envoyer un faxr
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnaibiatgif}
                        alt="thumbnail"
                        />
                    </div>
                    </div>
                </div>

                <div className="navlink-parent origin-top relative border-y-1 border-slate-300 py-1">
                    <h2 className="uppercase text-8xl font-oswald font-normal text-center">
                    blog
                    </h2>

                    <div className="navlink absolute flex top-0 text-black bg-[#d3fd50] py-1">
                    <div className="animatin-x flex items-center">
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Lire les articles
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thubnail3}
                        alt="thumbnail"
                        />
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Lire les articles
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnailhand}
                        alt="thumbnail"
                        />
                    </div>
                    <div className="animatin-x flex items-center">
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Lire les articles
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thubnail3}
                        alt="thumbnail"
                        />
                        <h2 className="whitespace-nowrap uppercase text-8xl font-oswald font-normal text-cente">
                        Lire les articles
                        </h2>
                        <img
                        className="mx-8 mt-2 shrink-0 w-48 h-17 rounded-full object-cover"
                        src={thumbnailhand}
                        alt="thumbnail"
                        />
                    </div>
                    </div>
                </div>
            </div>

            <div className="footer w-full flex flex-col lg:flex-row items-center justify-between px-3 py-2 mt-22 lg:mt-0">

                <h2 className="hidden lg:block font-oswald">KARACHI_4:54PM</h2>
                <div className="flex flex-col md:flex-row md:gap-4 font-oswald">
                    <p>Politique de confidentialité</p>
                    <p>Avis de confidentialité</p>
                    <p>Rapport éthique</p>
                    <p>Options de consentement</p>
                </div>
                <div className="flex items-center justify-center mt-4 lg:mt-0">
                    <button className="text-3xl md:text-5xl font-oswald px-3 md:px-5  border-2 rounded-full">FB</button>
                    <button className="text-3xl md:text-5xl font-oswald px-3 md:px-5  border-2 rounded-full">IG</button>
                    <button className="text-3xl md:text-5xl font-oswald px-3 md:px-5  border-2 rounded-full">BE</button>
                    <button className="text-3xl md:text-5xl font-oswald px-3 md:px-5  border-2 rounded-full">IN</button>
                </div>
            </div>
        </div>

    </div>


  );
};

export default NavMenu;
