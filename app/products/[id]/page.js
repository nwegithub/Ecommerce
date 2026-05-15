import ProductGallery from "../../../components/ProductGallery";
import AddToCart from "../../../components/AddToCart";
import RelatedProducts from "../../../components/RelatedProduct";

async function getProduct(id) {
  return {
    id,
    name: "Premium Hoodie",
    price: 49.99,
    description: "High-quality cotton hoodie for everyday wear. This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDABnah6v3nF9dX6VGKkj9j-CxYU51Vdux0g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr5x_NxZ_ZiE89wQto2IvNWr06AX6FLys2tg&s",
      "https://static.sociofyme.com/photo/97940626/97940626.jpg",
    ],
    sizes: ["Small", "Medium", "Large", "X-Large"],
  };
}

export default async function ProductDetail({ params }) {
  const product = await getProduct(params.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        
        <ProductGallery images={product.images} />

        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold" style={{fontFamily:'-apple-system'}}>{product.name}</h1>

          <p className="text-2xl text-green-600 font-semibold">
            ${product.price}
          </p>

          <p className="text-gray-600">{product.description}</p>
          <div className="w-full  bg-gray-400" style={{height:0.2}}/>
          <div>
            <h3 className="font-semibold mb-2">Select Size</h3>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className="border px-4 py-2 rounded-4xl bg-gray-300 text-gray-600 hover:bg-black hover:text-white"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="w-full  bg-gray-400 mt-3" style={{height:0.2}}/>

          <AddToCart product={product} />
        </div>
      </div>

      <RelatedProducts />
    </div>
  );
}