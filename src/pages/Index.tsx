
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import Dashboard from '@/components/Dashboard';
import CarbonCalculator from '@/components/CarbonCalculator';
import EcoProducts from '@/components/EcoProducts';
import Challenges from '@/components/Challenges';
import MainNavigation from '@/components/MainNavigation';

const Index = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-green-600">Sustainable Living Assistant</h1>
        
        <MainNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <Card className="border-green-100 shadow-md">
          <CardContent className="pt-6">
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'calculator' && <CarbonCalculator />}
            {activeTab === 'eco-products' && <EcoProducts />}
            {activeTab === 'challenges' && <Challenges />}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
