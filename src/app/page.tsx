'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CurveVisualization } from '@/components/ecc/CurveVisualization';
import { EncryptionDemo } from '@/components/ecc/EncryptionDemo';
import { HowItWorks } from '@/components/ecc/HowItWorks';
import { PointOperations } from '@/components/ecc/PointOperations';

export default function ECCSimulation() {
    useEffect(() => {
      const initializeFarcaster = async () => {
        try {
          // Wait for the DOM to be fully loaded
          if (typeof window !== 'undefined') {
            // Farcaster SDK initialization
            const { sdk } = await import("@farcaster/miniapp-sdk");
            console.log("Farcaster SDK initialized successfully", sdk);
          }
        } catch (error) {
          console.error('Failed to initialize Farcaster SDK:', error);
        }
      };

      initializeFarcaster();
    }, []);

    const [activeTab, setActiveTab] = useState<string>('intro');

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 py-8 px-4 pt-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Elliptic Curve Cryptography
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Interactive Visual Simulation & Learning Tool
              </p>
            </div>
  
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="intro">Introduction</TabsTrigger>
                <TabsTrigger value="curve">Visualize Curve</TabsTrigger>
                <TabsTrigger value="operations">Point Operations</TabsTrigger>
                <TabsTrigger value="crypto">Encrypt/Decrypt</TabsTrigger>
              </TabsList>
  
              <TabsContent value="intro" className="space-y-6">
                <HowItWorks />
              </TabsContent>
  
              <TabsContent value="curve" className="space-y-6">
                <CurveVisualization />
              </TabsContent>
  
              <TabsContent value="operations" className="space-y-6">
                <PointOperations />
              </TabsContent>
  
              <TabsContent value="crypto" className="space-y-6">
                <EncryptionDemo />
              </TabsContent>
            </Tabs>
  
            <Card className="mt-8 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="pt-6">
                <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
                  💡 <strong>Tip:</strong> This simulation uses a simplified elliptic curve for educational purposes. 
                  Real-world ECC uses much larger numbers for security!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      );
}
