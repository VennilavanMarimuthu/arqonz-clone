import Header from "@/components/header";
import CategoryScroll from "@/components/categoryScroll";
import FilterSidebar from "@/components/filterSidebar";
import ProductGrid from "@/components/productGrid";
import RelatedSearches from "@/components/relatedSearches";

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
