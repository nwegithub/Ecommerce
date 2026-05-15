export default function RelatedProducts() {
  const products = [
    { id: 1, name: "T-Shirt", price: 19 },
    { id: 2, name: "Sneakers", price: 79 },
    { id: 3, name: "Cap", price: 15 },
  ];

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold mb-6">Related Products</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="border p-4 rounded-xl hover:shadow"
          >
            <img
            src='https://i.pinimg.com/736x/8f/4a/57/8f4a57dc11eeb8aefb23614636980982.jpg'
             />
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-green-600">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}