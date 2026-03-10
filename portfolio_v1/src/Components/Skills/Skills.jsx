import "./Skills.css"
import Data from "../../data/Skills_Data.json"

const Skills = () => {
  console.log(Data)
  return (
    <>
        <section className='skills' id='Skills'>

            <div className="skills_container">

              <h3 className='skills_heading'>My Skills</h3>

              <div className="skills_list">

                {Data?.map((item,id)=>(

                  <div className="skill" key={id}>

                    <img src={item.img_url} alt={item.name} />

                    <h3 className='skill_type'>{item.name}</h3>

                    <div className='ratings'>

                      <h3>{item.name}</h3>

                      <div 
                      className={item.css_name} 
                      style={{"--percent-width" : `${item.percentage}%`}}
                      ></div>

                      <div className='percentage'>{item.percentage}%</div>

                    </div>
      
                  </div>

                ))}

              </div>

            </div>
            
        </section>
    </>
  )
}

export default Skills