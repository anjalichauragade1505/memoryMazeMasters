
import React from 'react';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Dashboard, Calculator, ShoppingBag, Award } from "lucide-react";

interface MainNavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const MainNavigation = ({ activeTab, setActiveTab }: MainNavigationProps) => {
  return (
    <NavigationMenu className="mx-auto mb-6">
      <NavigationMenuList className="flex gap-4">
        <NavigationMenuItem>
          <NavigationMenuLink
            className={cn(
              "flex flex-col items-center p-2 text-sm font-medium rounded-md transition-colors",
              activeTab === "dashboard" ? "bg-green-100 text-green-800" : "text-muted-foreground hover:bg-muted"
            )}
            onClick={() => setActiveTab("dashboard")}
          >
            <Dashboard className="h-5 w-5 mb-1" />
            <span>Dashboard</span>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink
            className={cn(
              "flex flex-col items-center p-2 text-sm font-medium rounded-md transition-colors", 
              activeTab === "calculator" ? "bg-green-100 text-green-800" : "text-muted-foreground hover:bg-muted"
            )}
            onClick={() => setActiveTab("calculator")}
          >
            <Calculator className="h-5 w-5 mb-1" />
            <span>Carbon Calculator</span>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink
            className={cn(
              "flex flex-col items-center p-2 text-sm font-medium rounded-md transition-colors", 
              activeTab === "eco-products" ? "bg-green-100 text-green-800" : "text-muted-foreground hover:bg-muted"
            )}
            onClick={() => setActiveTab("eco-products")}
          >
            <ShoppingBag className="h-5 w-5 mb-1" />
            <span>Eco Products</span>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink
            className={cn(
              "flex flex-col items-center p-2 text-sm font-medium rounded-md transition-colors", 
              activeTab === "challenges" ? "bg-green-100 text-green-800" : "text-muted-foreground hover:bg-muted"
            )}
            onClick={() => setActiveTab("challenges")}
          >
            <Award className="h-5 w-5 mb-1" />
            <span>Challenges</span>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default MainNavigation;
