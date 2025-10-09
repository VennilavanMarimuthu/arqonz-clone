import ProductCard from "./productCard.tsx";
import cement from "../images/cement.png";
import cement2 from "../images/cement2.png";
import cement3 from "../images/cement3.png";

const products = [
  {
    image: cement2,
    title: "High-Strength Cement Bricks - Durable, Weather-Resistant, and Built for Tough Conditions",
    moq: "10",
    price: "₹1,456",
    originalPrice: "₹1,856",
    discount: "20% off",
    rating: "4.5",
    verified: false,
  },
  {
    image: cement3,
    title: "High-Strength Cement Bricks - Durable, Weather-Resistant, and Built for Tough Conditions",
    moq: "10",
    price: "₹1,456",
    originalPrice: "₹1,856",
    discount: "20% off",
    rating: "4.5",
    verified: true,
  },
  {
    image: cement2,
    title: "High-Strength Cement Bricks - Durable, Weather-Resistant, and Built for Tough Conditions",
    moq: "10",
    price: "₹1,456",
    originalPrice: "₹1,856",
    discount: "20% off",
    rating: "4.5",
    verified: false,
  },
  {
    image: cement3,
    title: "High-Strength Cement Bricks - Durable, Weather-Resistant, and Built for Tough Conditions",
    moq: "10",
    price: "₹1,456",
    originalPrice: "₹1,856",
    discount: "20% off",
    rating: "4.5",
    verified: true,
  },
  {
    image: cement,
    title: "High-Strength Cement Bricks - Durable, Weather-Resistant, and Built for Tough Conditions",
    moq: "10",
    price: "₹1,456",
    originalPrice: "₹1,856",
    discount: "20% off",
    rating: "4.5",
    verified: false,
  },
  {
    image: cement,
    title: "High-Strength Cement Bricks - Durable, Weather-Resistant, and Built for Tough Conditions",
    moq: "10",
    price: "₹1,456",
    originalPrice: "₹1,856",
    discount: "20% off",
    rating: "4.5",
    verified: true,
  },
];

const ProductGrid = () => {
  return (
    <div className="flex-1">
      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-border mb-6">
        <button className="pb-3 px-1 font-bold text-neutral-500 border-b-2 border-primary">
          Products
        </button>
        <button className="pb-3 px-1 font-bold text-neutral-500 hover:text-foreground">
          Suppliers
        </button>
        <button className="pb-3 px-1 font-bold text-neutral-500  hover:text-foreground">
          Nearest Supplies
        </button>
        <button className="pb-3 px-1 font-bold text-neutral-500 hover:text-foreground">
          Verified Suppliers
        </button>
      </div>

      {/* Results Count */}
      <p className="text-base text-neutral-600 mb-6">
        Showing <span className="font-medium text-foreground">4,000+</span> products from global
        suppliers for "Cement"
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {products.concat(products).map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
