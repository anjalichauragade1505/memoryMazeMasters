
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Star, ThumbsUp } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  location: string;
  distance: string;
  rating: number;
  eco_score: number;
  price: string;
  image: string;
}

const EcoProducts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Sample product data
  const products: Product[] = [
    {
      id: 1,
      name: "Bamboo Toothbrush Set",
      category: "Personal Care",
      location: "EcoLife Store",
      distance: "1.2 miles",
      rating: 4.5,
      eco_score: 9.2,
      price: "$12.99",
      image: "https://placeholder.svg",
    },
    {
      id: 2,
      name: "Reusable Produce Bags",
      category: "Kitchen",
      location: "Green Earth Market",
      distance: "0.8 miles",
      rating: 4.8,
      eco_score: 9.5,
      price: "$15.99",
      image: "https://placeholder.svg",
    },
    {
      id: 3,
      name: "Recycled Glass Water Bottle",
      category: "Drinkware",
      location: "Sustainable Goods",
      distance: "2.1 miles",
      rating: 4.2,
      eco_score: 8.7,
      price: "$24.99",
      image: "https://placeholder.svg",
    },
    {
      id: 4,
      name: "Solar Powered Charger",
      category: "Electronics",
      location: "EcoTech Solutions",
      distance: "3.4 miles",
      rating: 4.6,
      eco_score: 9.0,
      price: "$45.99",
      image: "https://placeholder.svg",
    },
    {
      id: 5,
      name: "Compostable Kitchen Waste Bags",
      category: "Home",
      location: "Green Earth Market",
      distance: "0.8 miles",
      rating: 4.3,
      eco_score: 9.8,
      price: "$8.99",
      image: "https://placeholder.svg",
    },
    {
      id: 6,
      name: "Organic Cotton Bedsheets",
      category: "Bedroom",
      location: "Eco Comforts",
      distance: "4.2 miles",
      rating: 4.7,
      eco_score: 8.9,
      price: "$89.99",
      image: "https://placeholder.svg",
    }
  ];
  
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Eco-Friendly Products Near You</h2>
      <p className="text-muted-foreground">
        Discover sustainable products from local stores that help reduce your environmental impact.
      </p>
      
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search eco-friendly products..."
          className="pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map(product => (
          <Card key={product.id} className="overflow-hidden">
            <div className="h-48 bg-muted flex items-center justify-center">
              <img 
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardHeader>
              <div className="flex justify-between">
                <CardTitle className="text-lg">{product.name}</CardTitle>
                <Badge variant="outline" className="bg-green-100 text-green-800">
                  Eco Score: {product.eco_score}
                </Badge>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-1 h-3 w-3" /> 
                {product.location} ({product.distance})
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center mb-2">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-1" />
                <span>{product.rating}/5</span>
                <Badge variant="secondary" className="ml-2">
                  {product.category}
                </Badge>
              </div>
              <p className="font-semibold">{product.price}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm">View Details</Button>
              <Button size="sm" className="flex items-center">
                <ThumbsUp className="mr-1 h-4 w-4" />
                Save
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EcoProducts;
