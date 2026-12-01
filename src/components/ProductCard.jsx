const ProductCard = ({image, productName, price, available}) => {
    return (
        <>
           <div className="container">
            <div className="rows">
                <div className="card" >
  <img src={image} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{productName}</h5>
    <p className="card-text">Price: {price}</p>
    <p className="card-text">Available: {available}</p>

  </div>
</div>
            </div>
           </div>
        </>

    )
}
export default ProductCard