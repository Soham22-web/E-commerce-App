import React from "react";
import Products from "./Products";
export default class App extends React.Component {
  constructor() {
    super()
    this.state = ({
      

      // 
      all_product: true,

      elect_product: true,
      cloth_product: true


    })
  }

  

  // electronics handler
  Elect_handler=()=>{
    // alert()

    this.setState({
      elect_product:true,
      cloth_product:false
    })
  }


  // Clothing handler
  Cloth_Handler=()=>{
    this.setState({
      cloth_product:true,
      elect_product:false

    })
  }


  // all product Handler
  All_Handler=()=>{
    // alert()

    this.setState({
      elect_product:true,
      cloth_product:true
    })
  }

  render() {


    const electronics_products = [
      {
        id: 1,
        name: "Iphone 15 Pro",
        img: 'p1.jpg',
        btn1: 'Add To Cart',
        btn2: 'Buy Now'

      },

      {
        id: 2,
        name: "Watch",
        img: 'p3.jpg',
        btn1: 'Add To Cart  ',
        btn2: 'Buy Now'

      },

      {
        id: 3,
        name: "Neckband",
        img: 'p2.jpg',
        btn1: 'Add To Cart',
        btn2: 'Buy Now'

      },

      {
        id: 4,
        name: "Iphone 16 Pro Max",
        img: 'p1.jpg',
        btn1: 'Add To Cart',
        btn2: 'Buy Now'

      },


      {
        id: 5,
        name: "Oneplus Neckband",
        img: 'p2.jpg',
        btn1: 'Add To Cart',
        btn2: 'Buy Now'

      }
    ]



    const clothing_products = [
      {
        id: 1,
        name: "Mens",
        img: 'p5.jpg',
        btn1: 'Add To Cart',
        btn2: 'Buy Now'

      },
      {
        id: 2,
        name: "Womens",
        img: 'p4.jpg',
        btn1: 'Add To Cart',
        btn2: 'Buy Now'

      },
      {
        id: 3,
        name: "Kids",
        img: 'https://media.istockphoto.com/id/991204888/photo/smiling-young-hispanic-girl-posing-and-looking-at-the-camera-over-white-background.jpg?s=612x612&w=0&k=20&c=ah1Rdq4JzadJdyIzZnl22cRq5e-0JKd9rg206JQ7EVk=',
        btn1: 'Add to Cart',
        btn2: 'Buy Now'
      }
    ]

    return (
      <>

        <div className="container-fluid">
          <div className="row">

            <div className="col-md-12 p-3 text-center text-white fw-bold mb-3 bg-dark">
              <h1>Ecommerce App</h1>
            </div>

            <div className="col-md-12 text-center mb-2">

              <button className="btn btn-danger fw-bold " onClick={()=>this.All_Handler()}>All Products</button>
              <button className="btn btn-success fw-bold mx-4" onClick={()=>this.Elect_handler()}>Electronics Products</button>
              <button className="btn btn-primary fw-bold "  onClick={()=>this.Cloth_Handler()}>Clothing Products</button>
            </div>

            <div className="col-md-12">

              {/* nested grid */}
              <div className="row text-center">


                {/* electronics data */}
                {


                  this.state.elect_product ?

                    electronics_products.map((val, index, array) => {
                      return (
                        <div className="col-md-3 my-2">
                          <Products

                            name={val.name}
                            img={val.img}
                            btn1={val.btn1}
                            btn2={val.btn2}

                          />
                        </div>
                      )
                    }) : null
                }


                {/* clothing products */}

                {

                  this.state.cloth_product &&

                  clothing_products.map((val, index) => {
                    return (
                      <div className="col-md-3 my-2">
                        <Products

                          name={val.name}
                          img={val.img}
                          btn1={val.btn1}
                          btn2={val.btn2}

                        />
                      </div>
                    )
                  })
                }



              </div>

            </div>

          </div>
        </div>



      </>
    )
  }
}


