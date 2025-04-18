
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Home, Car, Utensils, ShoppingBag } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const CarbonCalculator = () => {
  const { toast } = useToast();
  const [results, setResults] = useState<number | null>(null);
  
  const calculateHomeFootprint = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const electricity = Number(formData.get('electricity'));
    const heating = Number(formData.get('heating'));
    const water = Number(formData.get('water'));
    
    // Simple calculation - in real app would be more complex
    const footprint = electricity * 0.5 + heating * 0.7 + water * 0.3;
    setResults(footprint);
    
    toast({
      title: "Calculation Complete",
      description: `Your home carbon footprint is estimated at ${footprint.toFixed(2)} kg CO₂e per month.`,
    });
  };
  
  const calculateTransportFootprint = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const carMiles = Number(formData.get('carMiles'));
    const publicTransport = Number(formData.get('publicTransport'));
    const flights = Number(formData.get('flights'));
    
    // Simple calculation
    const footprint = carMiles * 0.4 + publicTransport * 0.15 + flights * 50;
    setResults(footprint);
    
    toast({
      title: "Calculation Complete",
      description: `Your transport carbon footprint is estimated at ${footprint.toFixed(2)} kg CO₂e per month.`,
    });
  };
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Carbon Footprint Calculator</h2>
      <p className="text-muted-foreground">
        Calculate your carbon footprint based on your lifestyle and daily activities.
      </p>
      
      <Tabs defaultValue="home">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="home" className="flex items-center">
            <Home className="mr-2 h-4 w-4" />
            Home
          </TabsTrigger>
          <TabsTrigger value="transport" className="flex items-center">
            <Car className="mr-2 h-4 w-4" />
            Transport
          </TabsTrigger>
          <TabsTrigger value="food" className="flex items-center">
            <Utensils className="mr-2 h-4 w-4" />
            Food
          </TabsTrigger>
          <TabsTrigger value="shopping" className="flex items-center">
            <ShoppingBag className="mr-2 h-4 w-4" />
            Shopping
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="home">
          <Card>
            <CardHeader>
              <CardTitle>Home Energy Usage</CardTitle>
              <CardDescription>
                Enter your monthly home energy consumption.
              </CardDescription>
            </CardHeader>
            <form onSubmit={calculateHomeFootprint}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="electricity">Electricity usage (kWh/month)</Label>
                  <Input id="electricity" name="electricity" type="number" placeholder="e.g. 300" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="heating">Heating usage (therms/month)</Label>
                  <Input id="heating" name="heating" type="number" placeholder="e.g. 50" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="water">Water usage (gallons/month)</Label>
                  <Input id="water" name="water" type="number" placeholder="e.g. 2000" required />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Calculate Home Footprint</Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
        
        <TabsContent value="transport">
          <Card>
            <CardHeader>
              <CardTitle>Transport Usage</CardTitle>
              <CardDescription>
                Enter your monthly transportation habits.
              </CardDescription>
            </CardHeader>
            <form onSubmit={calculateTransportFootprint}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="carMiles">Car miles per month</Label>
                  <Input id="carMiles" name="carMiles" type="number" placeholder="e.g. 500" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="publicTransport">Public transport miles per month</Label>
                  <Input id="publicTransport" name="publicTransport" type="number" placeholder="e.g. 100" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="flights">Flight hours per year</Label>
                  <Input id="flights" name="flights" type="number" placeholder="e.g. 10" required />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Calculate Transport Footprint</Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
        
        <TabsContent value="food">
          <Card>
            <CardHeader>
              <CardTitle>Food Consumption</CardTitle>
              <CardDescription>
                Estimate your diet's carbon footprint.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Weekly meat consumption</Label>
                <div className="pt-2 pb-4">
                  <Slider defaultValue={[3]} max={7} step={1} />
                  <div className="flex justify-between mt-1 text-xs">
                    <span>None</span>
                    <span>Moderate</span>
                    <span>High</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Local food percentage</Label>
                <div className="pt-2 pb-4">
                  <Slider defaultValue={[50]} max={100} step={10} />
                  <div className="flex justify-between mt-1 text-xs">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Food waste</Label>
                <div className="pt-2 pb-4">
                  <Slider defaultValue={[30]} max={100} step={10} />
                  <div className="flex justify-between mt-1 text-xs">
                    <span>None</span>
                    <span>Some</span>
                    <span>High</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Calculate Food Footprint</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="shopping">
          <Card>
            <CardHeader>
              <CardTitle>Shopping Habits</CardTitle>
              <CardDescription>
                Analyze the impact of your purchases.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>New clothing items per month</Label>
                <div className="pt-2 pb-4">
                  <Slider defaultValue={[3]} max={20} step={1} />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Electronics purchases per year</Label>
                <div className="pt-2 pb-4">
                  <Slider defaultValue={[2]} max={10} step={1} />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Second-hand percentage</Label>
                <div className="pt-2 pb-4">
                  <Slider defaultValue={[20]} max={100} step={10} />
                  <div className="flex justify-between mt-1 text-xs">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Calculate Shopping Footprint</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
      
      {results !== null && (
        <Card className="bg-green-50">
          <CardHeader>
            <CardTitle>Your Results</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg">
              Estimated carbon footprint: <span className="font-bold">{results.toFixed(2)} kg CO₂e per month</span>
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              This is {results > 300 ? 'above' : 'below'} average. 
              {results > 300 ? ' Consider the recommendations below to reduce your impact.' : ' Great job keeping your carbon footprint low!'}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CarbonCalculator;
