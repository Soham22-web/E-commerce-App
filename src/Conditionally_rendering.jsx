import React from "react";
export default class Conditionally_Rendering extends React.Component {

    constructor() {
        super()
        this.state = ({
            show: true
        })
    }


    toggleData = () => {
        
                                     // alert()
                                     // if(this.state.show){
                                     //     this.setState({
                                     //         show:false
                                     //     })
                                     // }

                                    // else{
                                    //     this.setState({
                                    //         show:true
                                    //     })
                                    // }
                                    // or



        this.setState({
            show: !this.state.show
        })
    }


    render() {
        return (

            <>


                <h1>Conditionally Rendering In React </h1>
                <hr />
                <button className="btn btn-dark fw-bold" onClick={() => this.toggleData()}>Toggle Data</button>




                {/* {/* Conditionally rendering In React JS Using Ternary Operator */}

                {
                    this.state.show ? <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, assumenda.</p> : null
                }


                {/* {/* or/} */}

                {
                    this.state.show && <h1>Using Logical And </h1>
                }



                {/* ************************************************************* */}

                {/* if else 

                if(condition)
                {}
                else
                {
                    }


                    
                    
                    */}
                {/* ternary Operator 

                alternate to if else

                    syntax

                    condition ? true : false

                    let age=20;
                    const result=age>=18 ? "COngrats" :"Sorry"

                    alert(result)
                
                
                */}

                {/* logical && 


                        condition && true 
                
                
                
                
                
                */}
                {/* switch case */}

            </>
        )
    }
}