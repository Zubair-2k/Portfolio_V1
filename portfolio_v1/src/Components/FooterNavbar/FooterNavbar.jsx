import { useEffect, useRef, useState } from "react";
import "./FooterNavbar.css"

const FooterNavbar = () => {

    const [activeSection, setActiveSection] = useState("homePage");
        const sectionRef = useRef({});
    
        useEffect(()=>{
            const sections = ["Home","About","Skills","Projects","Experiences","Contact"]
    
            const observer = new IntersectionObserver((entries)=>{
                entries.forEach((entry)=>{
                    if(entry.isIntersecting){
                        setActiveSection(entry.target.id);
                        window.history.replaceState(null,null,`${entry.target.id}`)
                    }
                });
    
            },{ threshold : 0.2 });
    
            sections.forEach((id)=>{
                const section = document.querySelector(`#${id}`)
                if(section){
                    sectionRef.current[id]= section;
                    // console.log("Observing section", id)
                    observer.observe(section);
                }
                else{
                    console.warn("Section not Found:",id)
                }
            });
    
            return () =>{
                observer.disconnect();
            }
    
        },[]);

        const handleFooterNavClick = (e,sid) =>{
        e.preventDefault();
        
        const sectionId = document.querySelector(`#${sid}`);

        sectionId.scrollIntoView({
            behavior: "smooth"
        });

        window.history.replaceState(null,null,`${sid}`);
    }

    return (
        <>
            <div className='footer_navbar'>
                <div className="footer_navbar_container">
                    <ul className='footer_nav_items'>
                        <li className='footer_nav_item'>
                            <a onClick={(e)=> handleFooterNavClick(e,"Home")}>
                                <i className={activeSection === "Home" ? "fa-solid fa-house footer_navbar_logo_active" : "fa-solid fa-house"}></i>   
                            </a>
                            <span className={activeSection === "Home" ? "footer_nav_logo_name footer_nav_logo_name_active" : "footer_nav_logo_name"}>Home</span>
                        </li>
                        
                        <li className='footer_nav_item' >
                            <a onClick={(e)=> handleFooterNavClick(e,"About")}>
                                <i className={activeSection === "About" ? "fa-solid fa-circle-user footer_navbar_logo_active" : "fa-solid fa-circle-user"}></i>
                            </a>
                            <span className={activeSection === "About" ? "footer_nav_logo_name footer_nav_logo_name_active" : "footer_nav_logo_name"}>About</span>
                        </li>

                        <li className='footer_nav_item' >
                            <a onClick={(e)=> handleFooterNavClick(e,"Skills")}>
                                <i className={activeSection === "Skills" ? "fa-solid fa-user footer_navbar_logo_active" : "fa-solid fa-user"}></i>
                            </a>
                            <span className={activeSection === "Skills" ? "footer_nav_logo_name footer_nav_logo_name_active" : "footer_nav_logo_name"}>Skills</span>
                        </li>

                        <li className='footer_nav_item' >
                            <a onClick={(e)=> handleFooterNavClick(e,"Projects")}>
                                <i className={activeSection === "Projects" ? "fa-solid fa-user footer_navbar_logo_active" : "fa-solid fa-user"}></i>
                            </a>
                            <span className={activeSection === "Projects" ? "footer_nav_logo_name footer_nav_logo_name_active" : "footer_nav_logo_name"}>Projects</span>
                        </li>

                        <li className='footer_nav_item' >
                            <a onClick={(e)=> handleFooterNavClick(e,"Experiences")}>
                                <i className={activeSection === "Experiences" ? "fa-solid fa-screwdriver-wrench footer_navbar_logo_active" : "fa-solid fa-screwdriver-wrench"}></i>
                            </a>
                            <span className={activeSection === "Experiences" ? "footer_nav_logo_name footer_nav_logo_name_active" : "footer_nav_logo_name"}>Experience</span>
                        </li>

                        <li className='footer_nav_item' >
                            <a onClick={(e)=> handleFooterNavClick(e,"Contact")}>
                                <i className={activeSection === "Contact" ? "fa-solid fa-address-card footer_navbar_logo_active" : "fa-solid fa-address-card"}></i>
                            </a>
                            <span className={activeSection === "Contact" ? "footer_nav_logo_name footer_nav_logo_name_active" : "footer_nav_logo_name"}>Contact</span>    
                        </li>
                    </ul>
                </div>
                
            </div>
        </>
    )
}

export default FooterNavbar