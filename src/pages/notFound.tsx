import Header from "@/components/header.tsx";
import CategoryScroll from "@/components/categoryScroll.tsx";
import FilterSidebar from "@/components/filterSidebar.tsx";
import ProductGrid from "@/components/productGrid.tsx";
import RelatedSearches from "@/components/relatedSearches.tsx";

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
