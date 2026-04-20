import ProductsCard from "@/components/Products";

const getProducts = async()=>{
    const res = await fetch('http://localhost:5000/products', {cache: 'force-cache'});
    return res.json();
}

const ProductPage = async() => {
    const products = await getProducts();
    return (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <h2>Products are: {products.length}</h2>
            {
                products.map(product => <ProductsCard key = {product.id} product={product}></ProductsCard>)
            }
        </div>
    );
};

export default ProductPage;