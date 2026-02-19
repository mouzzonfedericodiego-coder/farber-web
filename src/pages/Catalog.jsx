import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Catalog() {
  return (
    <section className="catalog">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}
