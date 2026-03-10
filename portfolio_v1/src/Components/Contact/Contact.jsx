import { useState } from "react";
import "./Contact.css"

const Contact = () => {
    
    const [message, setMessage] = useState({name:"",email:"",feedback:""});
    const [emailStatus, setEmailStatus] = useState("");

    const formId = import.meta.env.VITE_REACT_APP_FORM_ID;

    console.log(formId)
    // console.log(import.meta.env.VITE_REACT_APP_FORM_ID)

    const handleFormChange = (e)=>{

        let {name,value} = e.target
        setMessage({...message,[name]:value})

        if (name === "email") {
            if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value)) {
                setEmailStatus("Please enter a valid Email address");
            } 
            else {
                setEmailStatus("");
            }
        }

    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(message.name === "" || message.email === "" || message.feedback === "") return;

        const formData = new FormData(e.target);
        console.log(formData)
        console.log(message)

        const response = await fetch(`https://formspree.io/f/${formId}`, {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json",
            },
        });

        console.log(response)

        if (response.ok) {
            alert("Message sent successfully!");
            setMessage({ name: "", email: "", message: "" }); // resets state
            e.target.reset(); // clears uncontrolled inputs
        } 
        else {
            alert("Oops! There was a problem.");
        }

        console.log(message)
        console.log(formData)
    };

    return (
    <>
        <section className='contact' id='Contact'>

            <div className="contactPageContainer">

                <h1 className='contactHeading'>My Contact</h1>

                <div className="contactPageContent">

                    <div className="getInTouch">

                        <div className="contactDetails">

                            <div className="contactDetailsCard">

                                <div className="contactDetailsHeading">
                                    Contact
                                </div>

                                <div className="contactDetailsContent">

                                    <div className="contactDetail">

                                        <i className="fa-solid fa-location-dot"></i>
                                        
                                        <div className="contactDetailValue">
                                            Erode
                                        </div>

                                    </div>

                                    <div className="contactDetail">

                                        <i className="fa-solid fa-envelope"></i>

                                        <div className="contactDetailValue">
                                            zubairarif2k@gmail.com
                                        </div>

                                    </div>

                                    <div className="contactDetail">

                                        <i className="fa-solid fa-phone"></i>

                                        <div className="contactDetailValue">
                                            +91 7399291047
                                        </div>

                                    </div>

                                    <div className="contactDetail">

                                        <i className="fa-brands fa-github"></i>
                                        
                                        <div className="contactDetailValue">
                                            www.github.com
                                        </div>

                                    </div>

                                </div>
                            </div>
                        </div>
                        
                        <div className="getInTouchHeadingContainer">

                            <div className="getInTouchContent">

                                <div className="getInTouchHeader">
                                    <div className="getInTouchHeading">
                                        Get in Touch
                                    </div>

                                    <div className="getInTouchSubHeading">
                                        Feel free to drop us a line below !
                                    </div>
                                    
                                </div>
                            

                                <div className="getInTouchContainer">
                                    
                                    <form className="getInTouchForm" onSubmit={handleSubmit}>
                    
                                        <input type='text'
                                        name='name'
                                        placeholder='Your Name'
                                        value={message.name}
                                        onChange={handleFormChange}
                                        autoComplete='true'
                                        required/>

                                        <input 
                                        type='email' 
                                        name='email' 
                                        placeholder='Your Email'
                                        value={message.email}
                                        onChange={handleFormChange}
                                        autoComplete='true' 
                                        required/>

                                        {emailStatus && <p style={{color:"red"}}>{emailStatus}</p>}
                                        
                                        <textarea 
                                        name='feedback'
                                        placeholder='Typing your message here...' 
                                        value={message.feedback}
                                        onChange={handleFormChange}
                                        required/>
                                        
                                        {!emailStatus && <button className='sendContact'>Send</button>}
                                        
                                    </form>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            
            </div>
        </section>
    </>
  )
}

export default Contact