import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const StairsAnimation = (props) => {
  const stairsConatinerRef = useRef(null);
  const pageRef = useRef(null)

  const currentPath = useLocation().pathname;
//   console.log(currentPath);
  // console.log(props.children,"props");

  useGSAP(() => {
    const timeLine = gsap.timeline();

    timeLine.to(stairsConatinerRef.current, {
      display: "block",
    });
    timeLine.from(".stairs", {
      height: 0,
      stagger: {
        amount: -0.3,
      },
    });
    timeLine.to(".stairs", {
      y: "100%",
      stagger: {
        amount: -0.3,
      },
    });
    timeLine.to(stairsConatinerRef.current, {
      display: "none",
    });
    timeLine.to(".stairs", {
      y: "0%",
    });

    gsap.from(pageRef.current,{
    opacity: 0,
    delay: 1,
    })

  }, [currentPath]);



  return (
    <div>
      <div ref={stairsConatinerRef} className="w-full h-full fixed z-10 top-0">
        <div className="flex w-full h-screen ">
          <div className="stairs bg-black w-1/6 h-full "></div>
          <div className="stairs bg-black w-1/6 h-full "></div>
          <div className="stairs bg-black w-1/6 h-full "></div>
          <div className="stairs bg-black w-1/6 h-full "></div>
          <div className="stairs bg-black w-1/6 h-full "></div>
          <div className="stairs bg-black w-1/6 h-full "></div>
        </div>
      </div>
      <div ref={pageRef}>
        {props.children}
      </div>
    </div>
  );
};

export default StairsAnimation;
