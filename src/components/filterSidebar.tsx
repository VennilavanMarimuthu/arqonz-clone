import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown } from "lucide-react";

const FilterSidebar = () => {
  const [expandedSections, setExpandedSections] = useState({
    brand: false,
    ratings: false,
    delivery: false,
    region: false,
    feature: false,
    color: false,
    strength: false,
    warranty: false,
    grade: false,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="w-full max-w-sm bg-white p-6 space-y-6 rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Filters</h2>
        <Button className="text-xs bg-transparent text-gray-600 hover:bg-transparent hover:text-teal-600 h-auto p-0">
          CLEAR ALL
        </Button>
      </div>

      {/* Categories */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-700">Categories</p>
        <p className="text-sm text-gray-600">{`Products > Cement`}</p>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-800">PRICE</label>
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="0"
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-teal-600"
        />
        <div className="flex gap-2">
          <select className="flex-1 border border-gray-300 px-2 py-1 text-sm rounded">
            <option>Min</option>
          </select>
          <select className="flex-1 border border-gray-300 px-2 py-1 text-sm rounded">
            <option>30000</option>
          </select>
        </div>
      </div>

      {/* Brand */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("brand")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">BRAND</span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.brand ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Argenx Verified Suppliers */}
      <div className="flex items-center space-x-2 border-t pt-4">
        <Checkbox id="verified" />
        <label
          htmlFor="verified"
          className="text-sm text-gray-700 cursor-pointer"
        >
          Argenx Verified Suppliers
        </label>
      </div>

      {/* Customer Ratings */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("ratings")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">
            CUSTOMER RATINGS
          </span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.ratings ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Delivery By */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("delivery")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">
            DELIVERY BY
          </span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.delivery ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Min Order */}
      <div className="space-y-3 border-t pt-4">
        <label className="text-sm font-semibold text-gray-800">MIN. ORDER</label>
        <input
          type="text"
          placeholder="Enter min order"
          className="w-full border border-gray-300 px-3 py-2 text-sm rounded"
        />
        <button className="text-sm text-teal-600 font-semibold ml-auto block">
          Apply
        </button>
      </div>

      {/* Supplier Region */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("region")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">
            SUPPLIER REGION
          </span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.region ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Feature */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("feature")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">FEATURE</span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.feature ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Color */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("color")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">COLOR</span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.color ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Strength Grade */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("strength")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">
            STRENGTH GRADE (MPa)
          </span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.strength ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Warranty */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("warranty")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">WARRANTY</span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.warranty ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Grade */}
      <div className="space-y-2 border-t pt-4">
        <button
          onClick={() => toggleSection("grade")}
          className="flex items-center justify-between w-full"
        >
          <span className="text-sm font-semibold text-gray-800">GRADE</span>
          <ChevronDown
            className={`h-4 w-4 text-gray-600 transition-transform ${
              expandedSections.grade ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;