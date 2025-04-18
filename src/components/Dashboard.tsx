
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { Leaf, Droplet, Zap, Car } from 'lucide-react';

const Dashboard = () => {
  // Sample data for charts
  const carbonData = [
    { name: 'Transport', value: 45 },
    { name: 'Food', value: 25 },
    { name: 'Home', value: 20 },
    { name: 'Other', value: 10 },
  ];
  
  const weeklyData = [
    { day: 'Mon', carbon: 8.2 },
    { day: 'Tue', carbon: 7.8 },
    { day: 'Wed', carbon: 6.5 },
    { day: 'Thu', carbon: 7.2 },
    { day: 'Fri', carbon: 8.5 },
    { day: 'Sat', carbon: 6.8 },
    { day: 'Sun', carbon: 5.4 },
  ];
  
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Your Sustainability Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Leaf className="mr-2 h-5 w-5 text-green-500" />
              Carbon Footprint Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={carbonData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {carbonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Zap className="mr-2 h-5 w-5 text-amber-500" />
              Weekly Carbon Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="carbon" stroke="#82ca9d" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Droplet className="mr-2 h-5 w-5 text-blue-500" />
              Water Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Current: 65%</span>
                <span>Target: 80%</span>
              </div>
              <Progress value={65} className="h-2 bg-blue-100" />
              <p className="text-sm text-muted-foreground mt-2">
                You've saved 320 gallons this month!
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Car className="mr-2 h-5 w-5 text-purple-500" />
              Transport Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Low-carbon trips: 70%</span>
                <span>Target: 75%</span>
              </div>
              <Progress value={70} className="h-2 bg-purple-100" />
              <p className="text-sm text-muted-foreground mt-2">
                You've avoided 42kg CO₂ through sustainable transport!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
