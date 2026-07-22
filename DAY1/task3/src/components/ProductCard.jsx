import image from "./src/assets/laptop.png";

function ProductCard(){
    return (
        <section className="card">
            <img src={image} alt="laptop"></img>
            <h1>Laptop</h1>
            <p>price:60,000</p>
            <button>Buy Now</button>

        </section>

    )
}

export default ProductCard;