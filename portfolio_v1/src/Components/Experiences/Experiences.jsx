import "./Experiences.css"

const Experiences = () => {
  return (
    <>
        <section className="experiences" id='Experiences'>
            
            <h2 className='experiences_heading'>My Academic and Professional Journey</h2>
            
            <div className="experiences_container">

                <div className="experiences_card education">

                    <div className="experiences_card_heading">
                  
                        <span className='experiences_card_logo'>
                            <i className="fa-solid fa-graduation-cap"></i>
                        </span>
                        <h4>Education</h4>
                
                    </div>
 
                    <div className='experiences_underline'></div>

                    <div className="experiences_history">
                    
                        <div className="experiences_detail">
                            <div className="experiences_year">2016-2018</div>

                            <div className="experiences_Institute">
                                <img 
                                src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQDxAQEBAWFRAVEBUXEBYVEBcQEA4SIBciIiAdHx8kKDQlJCYxJx8fLTItMSsuLzAwIytJTD81PzQ5Ly4BCgoKDg0OGxAQGjcdICEwLTcrLSsrNys3Ky0vLzA3Ny82LjE2Mzc3LjU2KzQvKys1LTc3Ny4rKzg0ODc0Ny0tNf/AABEIALQAtAMBIgACEQEDEQH/xAAbAAEAAQUBAAAAAAAAAAAAAAAAAQIDBQYHBP/EAEMQAAIBAwEEBgYGBgoDAAAAAAECAAMEERIFBiExEyJBUWFxMoGRscHRBxQWI0KhUlSSk8LhJDNDU2Jyo7LS8BU0gv/EABoBAQADAQEBAAAAAAAAAAAAAAABBAUDAgb/xAAqEQACAgIABQIFBQAAAAAAAAAAAQIDBBEFEiExQVFhEyIjgaEVMnHB8P/aAAwDAQACEQMRAD8A65ERBIiIgCIiAJMRAEREAREQBEmIBEmIgERJiAREmRAEiTEASJMQCmTECABERAERJgCIiAIiTAERIgCTEQBJkRAEREAREQCIkxAIiTIgEREQBJkRAJiIgCIiAJMRAIkiIgCIiCBESYBEkRIgEyJMQCIiIJEREApiIgExIlm9r9HSqVMZ0U2bzwMyUt9CG9LbL8TmJ3rvf77/AE6fymc3P21c3FwyVahZRSLAaEXjqA7B4y5Zg2QhzNroZtXFabbFCKe2bkInm2hfU6FM1KjYUe1j3Dxmi7U3xr1CRRxTTyDOfMn4TlTjTt/aixk5tWOvnfX0OiROSf8AmLr9Yq/vX+c9NnvLd0jwrFhkEh+uD4ceI9UtPhtmujRQjxulvTTR1KJg93d4kuwVI0VQMlc5DDvHymclCcJQlyyXU1qrY2RUovaYiaJvLvFdUrqrTpVcIunACI34QTxI78zG096L5mCitxJwPuqfyluOBZKPN00Z8+K0xsdentPR02TImI2lvLa0Cys5NReaKpJz58vzlOMJSeorZoTsjCPNJ6R59vbzraVRT6MvlAxIfTjJPDl4fnMb9vU/Vz+8/lMFbhr+9NRwBT1a62W0pTojmCfIYzMzcWuzF4paV6qZxrpmqaerXpwGLAHj3Zmi6aa0ozTb86MeORk3NyrklHfTfku/bxP1c/tj5TZNkX4uKCVgukNngTnGGI+E1O82TZ1aLLb0npXWkMtOqaiVWXJyAGJB4A8s8p5d094VttVGtnoy2QQP6s9uR3cvZPM6K7K26l1Xg915dtVqjfJaa7r1OhRPNs/aNK4UtRfUAcHgRg+Rnpme009M14yUltMREiQeiIiBAJmJ3rrFLKuRzKhfUWAP5EzLTVvpBrYt6aZ4tVzjvUKc/mRO2PHmtivcrZk+Sib9maBNz+jqkP6Q+OOEAPhxz7hNMm+bphqOzq1Uc/vXXxwmPeDNrPf0teuj5nhMd5HM/CbMBvdtU3Fwyqfu6ZKr3E9p9v5YmDVSSABkk8AOZkTYNx7UVLwE/wBmjOARnJ4Ae/PqnXpRT08I4fNl5HV92e2z3GqMoNWqEb9EL0mPM5HxmB2zsmpa1OjqYORlWHJhOtTHbX2NRutHS56mdOlsc8Z9wmXVxCanufVG7fwip16qWpfycusbpqNVKqekrAjjjPgfA8p1+jVDqrqcqygqe8EZEwH2MtP8f7Y+UzLaaFDhnRSpcOPHSq/ynjLvhc04rqe+H4tuNGSm1pnKtsVQ9zXYHIas5U941HEv7t0S95bgcxVVvUvE/kJjZsO4tDVeBs+gjt58NP8AFNa35KH7I+foXxcpe7/s6ROYX9AHaTJUHVa762TjqF/kZ0+c435oFLwv2OqsPDA0/CZOA/na9UfQcWj9KMvCaMpt6nSX+h0tKUlC6hqID16mdGvgeCqpfJPHAHYJr1e8LP8AeHUzMnXdUbKlgwJJ1AcG9BcAZGc8plNv0EqVDccfvqCVFyxUaAhWooweLAMrcuQPjnD9COgbpAwYENTXXguGZeOCeIxnBVT4kYnWqK8/5nC+TW9f5HtoVi4XU5W3VgRj7vSwIDVFAY6GU1A2FwpAzwxMrvBQpVLL6w6KLoP0dQq3pVFcq2QOBzgnl3TXtnUFfCFSrsGw5J0aDpBY8uCqHPr8Jkdu1FWzoqoI6avVuMM2XVCSEzxPNTnPhOjhq5KPr+Dlz7x5Oa8fky30cqejrns1IB7D85uE1/ca20WYJ/tHZ8d34f4ZsEoZT3dJr1NbBi448U/QRESuXCmaLtDfO4StURFpFFdgpKuSQDwPpTeZyHaFA061SmeauR54POX8CqFkmpLZkcWvsphFweupu26+8da6rNTqLTAFMt1VYHmB2k988H0iVgalCn2qjN7Tj+GYLYG1jaVTVCB8oVILaeBIPP1CU7c2q11W6RlCgKFUA50r59vEmXY4rjkcyWoozbM9Tw3CUtybMfOkbPtSuydA4lrWowx26wWHvnPLWg1SolNRlmYADxM7BQpBEVF9FVCr5AYnjiVmuVfc6cFp5ueXto41Nl3AqAXbAni1FgvidSn3AzF7f2cba4enjq5zTPeh5fLzE8drcPSdaiNpdTlTLk18anS8ozqpPGyE5Ls+p2OYXa289C2qdE4dm0gnQFIXPYckcfnNc+3NfT/VU9Xf1tPsz8ZrN1cvVdqlRtTscsTM2jh8nL6nY2crjEFFfB6v+DfRvxa/oVf2U/5TJbzXGiyrtjnT04PMaiF+M0HdnZhuLhFxmmpDVO7SOz18vXNw39rFbTH6dVQfLBPvAkW0VwujCH3PVGVdZjTss9Ho5xNy+jmiC9ep2hVUeRJJ/wBomnToP0e0sWztji1Y8e9Qox+ZMvZ8tUtepl8JhzZKfps2ma1v1s41bcVFBLUiTj/AefuB9RmyyHQEEEAgjBBGQRMOqx1zUl4Pqb6lbW4PyaRuoad3bPZ1h6B108YyFJ7PIk/tT13W7dcroGgjUpylV6CvjGSaeGUHhzGOfLsmA2hbVNm3gZPRBzTJ4h07Qfd+fdOh7OvqdemtWmcqefep7QfGXMncWrIftl1+5m4TU06bOko9PsYa13c1MDcBCqtnSC1Z6pCgKXqNxOOPVAA4zU9rV2v77TT4gsKdPh+AdvLlzPhNl3222KVM29Nh0jjr4500+Z93mJZ3E2MUU3NQYZhikCOSdrev3ec9VN11u2XfsjxkRV1qx4dl1k/6Nqt6IpoiL6KqFXyAwJdMGJnPbNlaS0iIiJB6KJru8u7IuT0tMhauOtn0amOXkZsUmdK7JVy5ovqcrqYXQ5JraOWXG712nA0GP+UdJ7sybbdy7qcqDD/N9378TqcsXt5TooXqHCj2k9wl79StfTSMv9Ep33Zhd2t2RanpKhDVsEDHoUx4Z7fHxx57FMCm9lsSAQ4BPMoMD2GZymwYBgcgjIPeJStlOb5pmrVRGmKjBaR4dtbIp3VPQ4ww9BgOsh+XeJot9ujdUydKiovepGfYeOfKdKidKMqyrouxVycCnIe5Lr6o5KNiXROPq9X92w+Ey1huXcufvdNNc8csHY+QHxIm67L2tTuNfRhuoRnUAOefHwnvlifEbe2tFWHBaIvb2zx7K2ZStk0Uhw/ETxZz4mYbfXZde4WiKKagpcsNSr3Y5keM2aJThbKM+fuzQsx4Tr+F2Xscu+yl9/cf6lP/AJTft27J6FrSpuAHAOoA5wSxPxmTidL8udy1I4Y3D6seXNDe2Ili/u1o02qPnSuM4GTzx8ZGz7ta1NaqZ0tnGRx4HHwlfT1svHn25spLqkabcGHFG7Uac9tL652fVqJjBxhlbiuexhOpzGbZ2JRugvSAgqeDD0sdo8pax8hQXJNbizPzMOVj+JW+WSNJ3Z2K95VNark0g2XJPGq3PGffOivRUqUKjQV0kYwNOMYkW9BaaKiKFRRgAdkuTnfe7Zb8LsdcTFVENd2+79TUq2xmWkOgplKv1yq4IXmE6U085/DnSPXPVu0lc3N7UrIyip0TU9Qxw63DzAKg+M2MyJ4dm1o6xpSe99hEROZ3KYiTAEwO9uzalZEamNRQsSvawOPl+cz0w28dtcMqvbuwK51KrldQ8BPcHqRK7mEuNtUnQULm2KY5lAFanxz1QRwmybMejTtA1Ni1JVZgTxfAJJ7vGYPaW0bm4omkbJwxx1ijYB7wMcPbMpsbZDU7R6LnDVA+rHHo8rjHjOk0tehL7GOtby/uhUq0WRKYYhVIBJ4cskeXOZjYN5Vq0z09NkqKcElCgfxGZgtm17qzWpR+qs/WJVlDFMkd4HEcpnthC56MtctlmPVXSqlF8cDnIn28aDNW3aFyxrC3ZVBKlmYZ78Ac+eT7JnN29qVqlSrQr4LpniAByOCOEsbl2lSn04qU2XJTGpSurnyzK9h2tRb66dkYIxfSxUhW645GeptPYfUqv9qV6lz9Vtiqkek5GrkOPf5cucottqXFC6W3uiHD40MoAxk4HYO3/vfRfWle2vDc0aRqU39NV4tx5955jOZRSt693d0670jSp09ONQOpsHOOPPjI1HXtr8k9DI7ybWagESkAarkheGdI8u/Pungvbu+tNFStUSpTLYYAAfAeM9O9OzalTo61EZqUzxA5kcxjy+M8G0611erToi1amNepmYMF5d5HAcTEEtL8kLRld46wewqOOTLTIz3Flle6f/pUf/v/AHmU7cs2Fg1FAXZUpqAFyzYZez1S7u1RZLSkrqVYasgjBGXJnl65Ne5HgykRE5HkiIMQCIiIJESIgCBEmAJMiTAEREECJMQBEQIAiTEAiJMQCIkxAIiJEASMyZSTBIkEyCZSTAKsxLZaIBfiWsydRgF2JazGYIL0S1mMwC7EtZjMAuyZZzGYBeiWsyMwC9Es5jMAvRLOYzALsgy1mCYBcMpMoJlMElRMoYwRKSsApJiNEmAXcxIxGIBOZOZTEAqzEiIBVmJTEAqjMpiAVZjMpiAVZjMpjEAnMZkYjEAnMiRiMQCcyIxGDABkSdJjSYBESdMQCMwDEQCYiIAEZiIAkxEAiTEQBIiIBMREAREQQJMRJAiIkEjMREARESQf/9k="
                                alt="JCI_logo" className='institute_logo'/>
                        
                                Jaycees Matricualtion Higher Secondary School
                            </div>

                            <div className="experiences_studies">10th - 12th standard</div>

                        </div>
                      
                        <div className="experiences_detail">

                            <div className="experiences_year">2018-2022</div>

                            <div className="experiences_Institute">

                                <img src="data:image/png;base64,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"
                                alt="kongu_logo" className='institute_logo'/>
                                Kongu College of Engineering
                            </div>

                            <div className="experiences_studies">Information Technology</div>

                        </div>
                    
                    </div>

                </div>

                <div className="experiences_card professional">

                    <div className="experiences_card_heading">

                        <span className='experiences_card_logo'>
                            <i className="fa-solid fa-briefcase"></i>
                        </span>

                        <h4>Work Experiences</h4>

                    </div>
                
                    <div className='experiences_underline'></div>

                    <div className="experiences_history">

                        <div className="experiences_detail">

                            <div className="experiences_year">Dec 2021 - Dec 2023</div>

                            <div className="experiences_Institute">
                                <img src="data:image/png;base64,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"
                                    alt="Tringapps_logo" className='institute_logo'/>
                                Tring Apps Inc.
                            </div>

                            <div className="experiences_studies">
                                Front End Developer
                                <br/>
                                Data Engineer
                            </div>
                        </div>
                        {/* <div className="experiences_detail">
                        <div className="experiences_year"></div>
                        <div className="experiences_Institute"></div>
                        <div className="experiences_studies"></div>
                        </div>
                        <div className="experiences_detail">
                        <div className="experiences_year"></div>
                        <div className="experiences_Institute"></div>
                        <div className="experiences_studies"></div>
                        </div> */}
                    </div>

                </div>

            </div>

        </section>
    </>
  )
}

export default Experiences