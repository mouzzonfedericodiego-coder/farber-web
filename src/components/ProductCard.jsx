export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <span className="price">
        Desde ${product.priceFrom.toLocaleString()}
      </span>

      <a
        href="https://wa.me/5491128462282"
        target="_blank"
        className="link"
      >
        Cotizar →
      </a>
    </div>
  );
}
