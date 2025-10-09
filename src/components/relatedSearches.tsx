import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import ProductCard from "./ProductCard";
import cement from "../images/cement.png";
import cement2 from "../images/cement2.png";
import cement3 from "../images/cement3.png";

const relatedProducts = [
  {
    image: cement,
    title: "High-strength cement bricks for all your..",
    price: "₹1,456",
    originalPrice: "₹850",
    discount: "20% off",
    rating: "4.5",
    moq:""
  },
  {
    image: cement2,
    title: "High-strength cement bricks for all your..",
    price: "₹1,456",
    originalPrice: "₹850",
    discount: "20% off",
    rating: "4.5",
     moq:""
  },
  {
    image: cement3,
    title: "High-strength cement bricks for all your..",
    price: "₹1,456",
    originalPrice: "₹850",
    discount: "20% off",
    rating: "4.5",
     moq:""
  },
  {
    image: cement2,
    title: "High-strength cement bricks for all your..",
    price: "₹1,456",
    originalPrice: "₹850",
    discount: "20% off",
    rating: "4.5",
     moq:""
  },
  {
    image: cement3,
    title: "High-strength cement bricks for all your..",
    price: "₹1,456",
    originalPrice: "₹850",
    discount: "20% off",
    rating: "4.5",
     moq:""
  },
];

const RelatedSearches = () => {
  return (
    <div className="bg-category border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="m-8 bg-orange-50 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Related Searches</h2>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {relatedProducts.map((product, index) => (
              <div key={index} className="flex-shrink-0 w-64">
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
        

        {/* BOM Banner */}
        <div className="m-8 bg-orange-50 rounded-lg">
          <div className="mt-12 text-black text-background rounded-lg p-6 flex items-center justify-between">
            <p className="text-lg font-medium">
              Still searching for the perfect supplier? Let verified partners come to you.{" "}
              <span className="font-bold">Request Your RQM Today!</span>
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8">
              RQM
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatedSearches;
