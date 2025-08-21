const Products = (props) => {

    console.log(props)


    return (
        <>

            <div className="card">
                <div className="card-header">
                    <h2>{props.name}</h2>
                </div>
                <div className="card-body">
                    <img src={props.img} className="img-fluid" alt="" style={{ height: '300px' }} />
                </div>
                <div className="card-footer">
                    <button className="btn btn-sm btn-dark fw-bold">{props.btn1}</button>
                    <button className="btn btn-sm btn-primary fw-bold ms-2">{props.btn2}</button>
                </div>
            </div>

        </>
    )
}

export default Products