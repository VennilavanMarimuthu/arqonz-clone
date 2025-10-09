import Header from "@/components/Header";
import CategoryScroll from "@/components/CategoryScroll";
import FilterSidebar from "@/components/FilterSidebar";
import ProductGrid from "@/components/ProductGrid";
import RelatedSearches from "@/components/RelatedSearches";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CategoryScroll />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="hidden lg:block">
            <FilterSidebar />
          </div>
          <ProductGrid />
        </div>
      </div>
      
      <RelatedSearches />
    </div>
  );
};

export default Index;
