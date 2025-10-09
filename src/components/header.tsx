import { Search, UserRound, Heart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import arqonzLogo from "../images/arqonz.png";

const Header = () => {
  return (
    <header className="bg-header border-b rounded-3xl shadow-2xl bg-orange-50 border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Header */}
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <img src={arqonzLogo} alt="Arqonz Logo" className="h-8 object-contain min-w-[300px]" />
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Button
                size="icon"
                className="bg-transparent hover:bg-transparent absolute left-1 top-1/2 -translate-y-1/2"
              >
                <Search className="h-4 w-4 text-black scale-x-[-1]" />
              </Button>
              <Input
                type="text"
                placeholder=""
                className="w-full pl-4 pr-10 py-2 rounded-full border-border"
              />
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" className="hidden sm:flex">
              <UserRound className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="ghost" className="hidden sm:flex">
              <Heart className="h-5 w-5" />
            </Button>
            <Button className="bg-foreground text-background hover:bg-foreground/90">
              Sign In
            </Button>
            <Button size="icon" variant="ghost" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className="relative w-full">
            <Button
              size="icon"
              className="absolute left-1 top-1/2 -translate-y-1/2 scale-x-[-1] bg-transparent text-black hover:bg-transparent hover:text-black"
            >
              <Search className="h-4 w-4" />
            </Button>
            <Input
              type="text"
              placeholder=""
              className="w-full pl-4 pr-10 py-2 rounded-full border-border "
            />
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden lg:flex items-center gap-6 py-1 border-border">
          <Button variant="ghost" className="gap-2 font-bold hover:bg-transparent hover:text-black">
            <Menu className="h-4 w-4" />
            All Categories
          </Button>
          <Button variant="ghost" className="font-bold hover:bg-transparent hover:text-black">Products</Button>
          <Button variant="ghost" className="font-bold hover:bg-transparent hover:text-black">Professionals</Button>
          <Button variant="ghost" className="font-bold hover:bg-transparent hover:text-black">Properties</Button>
          <Button variant="ghost" className="font-bold hover:bg-transparent hover:text-black">Projects</Button>
          <Button variant="ghost" className="font-bold hover:bg-transparent hover:text-black">Explore Tools</Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
