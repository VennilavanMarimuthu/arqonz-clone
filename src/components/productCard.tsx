import { Heart, Star } from "lucide-react";

interface ProductCardProps {
  image: string;
  title: string;
  moq: string;
  price: string;
  originalPrice: string;
  discount: string;
  rating: string;
}

const ProductCard = ({
  image,
  title,
  moq,
  price,
  originalPrice,
  discount,
  rating,
}: ProductCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden w-full">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-100 rounded-t-2xl m-3 mb-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-xl"
        />
      </div>

      {/* Content */}
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-[13px] leading-[1.35] text-gray-900 line-clamp-2 flex-1">
            {title}
          </h3>
          <button className="bg-transparent hover:bg-gray-100 rounded-full h-7 w-7 flex items-center justify-center transition-colors flex-shrink-0">
            <Heart className="h-4 w-4 text-gray-700 stroke-2" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 mb-2">
          {moq && (
            <>
              <span className="text-xs text-gray-600">MOQ:</span>
              <span className="text-xs font-semibold text-gray-900">{moq}</span>
            </>
          )}
          <Star className="h-3 w-3 fill-amber-500 text-amber-500 ml-auto" />
          <span className="text-sm font-bold text-teal-800">{rating}</span>
        </div>

        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-2xl font-bold text-gray-900">{price}</span>
          <span className="text-sm text-gray-500 line-through">
            {originalPrice}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">{discount}</div>
          <button className="bg-teal-800 hover:bg-teal-900 text-white rounded-md font-semibold text-sm px-5 py-2.5 transition-colors whitespace-nowrap">
            Send Enquiry
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;