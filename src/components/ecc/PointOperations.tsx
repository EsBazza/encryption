'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { eccUtils, type Point } from '@/lib/ecc-utils';
import { Plus, X as Multiply, RefreshCw } from 'lucide-react';

export function PointOperations(): JSX.Element {
  const [a, setA] = useState<number>(2);
  const [b, setB] = useState<number>(3);
  const [p, setP] = useState<number>(97);
  
  const [point1, setPoint1] = useState<Point>({ x: 3, y: 6 });
  const [point2, setPoint2] = useState<Point>({ x: 9, y: 7 });
  const [scalar, setScalar] = useState<number>(5);
  
  const [additionResult, setAdditionResult] = useState<Point | null>(null);
  const [multiplicationResult, setMultiplicationResult] = useState<Point | null>(null);
  const [steps, setSteps] = useState<string[]>([]);

  const handlePointAddition = (): void => {
    const result = eccUtils.pointAddition(point1, point2, a, p);
    setAdditionResult(result);
    
    setSteps([
      '1. Given two points P1 and P2 on the curve',
      `   P1 = (${point1.x}, ${point1.y})`,
      `   P2 = (${point2.x}, ${point2.y})`,
      '',
      '2. Calculate the slope (λ) of the line through P1 and P2:',
      `   λ = (y2 - y1) / (x2 - x1) mod ${p}`,
      `   λ = (${point2.y} - ${point1.y}) / (${point2.x} - ${point1.x}) mod ${p}`,
      '',
      '3. Find where the line intersects the curve again:',
      `   x3 = λ² - x1 - x2 mod ${p}`,
      `   y3 = λ(x1 - x3) - y1 mod ${p}`,
      '',
      '4. The result P3 = P1 + P2:',
      `   P3 = (${result.x}, ${result.y})`,
      '',
      '✨ The new point is also on the elliptic curve!'
    ]);
  };

  const handleScalarMultiplication = (): void => {
    const result = eccUtils.scalarMultiplication(point1, scalar, a, p);
    setMultiplicationResult(result);
    
    const stepsList: string[] = [
      `1. Scalar multiplication: ${scalar} × P means adding P to itself ${scalar} times`,
      `   P = (${point1.x}, ${point1.y})`,
      '',
      '2. Using the "double and add" algorithm:',
      `   Convert ${scalar} to binary: ${scalar.toString(2)}`,
      '',
      '3. Process each bit from left to right:',
      '   - For each bit, double the current point',
      '   - If bit is 1, add the original point',
      '',
      `4. After ${scalar} additions, we get:`,
      `   ${scalar} × P = (${result.x}, ${result.y})`,
      '',
      '💡 This is what makes ECC secure - it\'s easy to multiply,',
      '   but very hard to reverse (find the scalar given the result)!'
    ];
    
    setSteps(stepsList);
  };

  const generateRandomPoint = (): void => {
    const points = eccUtils.findValidPointsModulo(a, b, p);
    if (points.length > 0) {
      const randomPoint = points[Math.floor(Math.random() * points.length)];
      setPoint1(randomPoint);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Elliptic Curve Parameters</CardTitle>
          <CardDescription>
            Curve equation: y² = x³ + ax + b (mod p)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="param-a">Parameter a</Label>
              <Input
                id="param-a"
                type="number"
                value={a}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setA(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="param-b">Parameter b</Label>
              <Input
                id="param-b"
                type="number"
                value={b}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setB(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="param-p">Prime modulus p</Label>
              <Input
                id="param-p"
                type="number"
                value={p}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setP(Number(e.target.value))}
                className="mt-1"
              />
            </div>
          </div>
          <Alert>
            <AlertDescription>
              For simplicity, we use small numbers. Real cryptography uses primes with hundreds of digits!
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-green-600" />
              Point Addition
            </CardTitle>
            <CardDescription>
              Add two points on the elliptic curve: P1 + P2
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="p1x">P1.x</Label>
                  <Input
                    id="p1x"
                    type="number"
                    value={point1.x}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                      setPoint1({ ...point1, x: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="p1y">P1.y</Label>
                  <Input
                    id="p1y"
                    type="number"
                    value={point1.y}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                      setPoint1({ ...point1, y: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="p2x">P2.x</Label>
                  <Input
                    id="p2x"
                    type="number"
                    value={point2.x}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                      setPoint2({ ...point2, x: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="p2y">P2.y</Label>
                  <Input
                    id="p2y"
                    type="number"
                    value={point2.y}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                      setPoint2({ ...point2, y: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <Button onClick={handlePointAddition} className="w-full">
                Calculate P1 + P2
              </Button>

              {additionResult && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Result:</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    P3 = ({additionResult.x}, {additionResult.y})
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Multiply className="w-5 h-5 text-blue-600" />
              Scalar Multiplication
            </CardTitle>
            <CardDescription>
              Multiply a point by a scalar: k × P
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="px">P.x</Label>
                  <Input
                    id="px"
                    type="number"
                    value={point1.x}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                      setPoint1({ ...point1, x: Number(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="py">P.y</Label>
                  <Input
                    id="py"
                    type="number"
                    value={point1.y}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                      setPoint1({ ...point1, y: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="scalar">Scalar (k)</Label>
                <Input
                  id="scalar"
                  type="number"
                  value={scalar}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                    setScalar(Number(e.target.value))
                  }
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleScalarMultiplication} className="flex-1">
                  Calculate k × P
                </Button>
                <Button onClick={generateRandomPoint} variant="outline">
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>

              {multiplicationResult && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Result:</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    {scalar} × P = ({multiplicationResult.x}, {multiplicationResult.y})
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {steps.length > 0 && (
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
          <CardHeader>
            <CardTitle>Step-by-Step Calculation</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono">
              {steps.join('\n')}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
