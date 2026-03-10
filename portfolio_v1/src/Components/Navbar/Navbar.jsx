import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import "./Navbar.css"

const Navbar = () => {

    const [activeSection, setActiveSection] = useState("homePage");
    const sectionRef = useRef({});

    useEffect(()=>{
        const sections = ["Home","About","Skills","Projects","Experiences","Contact"]

        const observer = new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{
                if(entry.isIntersecting){
                    setActiveSection(entry.target.id);
                    window.history.replaceState(null,null,`${entry.target.id}`);
                }
            });

        },{ threshold : 0.6 });

        sections.forEach((id)=>{
            const section = document.querySelector(`#${id}`)
            if(section){
                sectionRef.current[id]= section;
                observer.observe(section);
            }
        });
        return () =>{
            observer.disconnect();
        }

    },[]);

    useGSAP(()=>{

        gsap.fromTo(".navbar",{
            y:-40,
            opacity:0
        },{
            y:0,
            opacity:1,
            duration:0.8,
            // stagger:1,
            // scrollTrigger:{
            //     trigger: ".about",
            //     start: "-60%",
            //     end: "0%",
            //     scrub:true,
            //     markers: true,
            // }
        })

        gsap.fromTo(".navbar_items",
        {
            y:-100,opacity:0
        },
        {
            y:0,
            opacity:1,
            duration:0.5,
            ease:"power1.out",
            stagger:0.5
        })

    },[])

    const handleClick = (e,sid) =>{
        e.preventDefault();
        
        const sectionId = document.querySelector(`#${sid}`);

        sectionId.scrollIntoView({
            behavior: "smooth"
        });

        window.history.replaceState(null,null,`${sid}`);
    }

  return (
    <>
    
        <div className='navbar'>

            <img src="./logoImg.jpg" alt="logo_Img" className='logo_img' />

            <ul className='navbar_items'>

                <li>
                    <a className={activeSection === "Home" ? "navbar_active" : ""} 
                    onClick={(e)=> handleClick(e,"Home")}
                    >Home</a>
                </li>

                <li>
                    <a className={activeSection === "About" ? "navbar_active" : ""}
                    onClick={(e)=> handleClick(e,"About")}
                    >About</a>
                </li>

                <li>
                    <a className={activeSection === "Skills" ? "navbar_active" : ""}
                    onClick={(e)=> handleClick(e,"Skills")}
                    >Skills</a>
                </li>

                <li>
                    <a className={activeSection === "Projects" ? "navbar_active" : ""}
                    onClick={(e)=> handleClick(e,"Projects")}
                    >Projects</a>
                </li>

                <li>
                    <a className={activeSection === "Experiences" ? "navbar_active" : ""}
                    onClick={(e)=> handleClick(e,"Experiences")}
                    >Experience</a>
                </li>

                <li>
                    <a
                    className={activeSection === "Contact" ? "navbar_active" : ""}
                    onClick={(e)=> handleClick(e,"Contact")}
                    >Contact</a>
                </li>

            </ul>

            <a href="./Zubair_A-Resume.pdf" download="Zubair_A_Resume.pdf" className='csv_btn'>
                <div className='csv_btn_container'>
                    <i className="fa-solid fa-cloud-arrow-down"></i>
                    <p>CV</p>
                </div>
            </a>

        </div>

    </>
  )
}

export default Navbar