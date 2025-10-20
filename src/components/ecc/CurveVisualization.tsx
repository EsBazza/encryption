'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { eccUtils } from '@/lib/ecc-utils';

export function CurveVisualization(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [a, setA] = useState<number>(2);
  const [b, setB] = useState<number>(3);
  const [showPoints, setShowPoints] = useState<boolean>(true);
  const [selectedPoint, setSelectedPoint] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const scale = 30;
    const centerX = width / 2;
    const centerY = height / 2;

    // Clear canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    for (let i = -10; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(centerX + i * scale, 0);
      ctx.lineTo(centerX + i * scale, height);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(0, centerY + i * scale);
      ctx.lineTo(width, centerY + i * scale);
      ctx.stroke();
    }

    // Draw axes
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    // Draw curve: y² = x³ + ax + b
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    
    for (let x = -10; x <= 10; x += 0.05) {
      const ySquared = x * x * x + a * x + b;
      if (ySquared >= 0) {
        const y1 = Math.sqrt(ySquared);
        const y2 = -Math.sqrt(ySquared);
        
        const px1 = centerX + x * scale;
        const py1 = centerY - y1 * scale;
        const px2 = centerX + x * scale;
        const py2 = centerY - y2 * scale;
        
        if (py1 >= 0 && py1 <= height) {
          ctx.fillStyle = '#3b82f6';
          ctx.fillRect(px1 - 1, py1 - 1, 2, 2);
        }
        if (py2 >= 0 && py2 <= height) {
          ctx.fillStyle = '#3b82f6';
          ctx.fillRect(px2 - 1, py2 - 1, 2, 2);
        }
      }
    }

    // Show valid points if enabled
    if (showPoints) {
      const points = eccUtils.findValidPoints(a, b, 10);
      points.forEach((point: { x: number; y: number }) => {
        const px = centerX + point.x * scale;
        const py = centerY - point.y * scale;
        
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }

    // Highlight selected point
    if (selectedPoint) {
      const px = centerX + selectedPoint.x * scale;
      const py = centerY - selectedPoint.y * scale;
      
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(px, py, 8, 0, 2 * Math.PI);
      ctx.fill();
      
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Draw labels
    ctx.fillStyle = '#000000';
    ctx.font = '14px sans-serif';
    ctx.fillText('x', width - 20, centerY - 10);
    ctx.fillText('y', centerX + 10, 20);
    ctx.fillText(`y² = x³ + ${a}x + ${b}`, 10, 30);

  }, [a, b, showPoints, selectedPoint]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const scale = 30;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const mathX = (x - centerX) / scale;
    const mathY = -(y - centerY) / scale;

    const points = eccUtils.findValidPoints(a, b, 10);
    const clickedPoint = points.find((p: { x: number; y: number }) => 
      Math.abs(p.x - mathX) < 0.3 && Math.abs(p.y - mathY) < 0.3
    );

    if (clickedPoint) {
      setSelectedPoint(clickedPoint);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Elliptic Curve Visualization</CardTitle>
          <CardDescription>
            The equation: y² = x³ + ax + b (modulo p in real crypto, but we use real numbers here for visualization)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center gap-4">
            <canvas
              ref={canvasRef}
              width={600}
              height={400}
              className="border-2 border-gray-300 rounded-lg cursor-pointer max-w-full"
              onClick={handleCanvasClick}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Parameter a: {a}
                </label>
                <Slider
                  value={[a]}
                  onValueChange={(values: number[]) => setA(values[0])}
                  min={-5}
                  max={5}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Parameter b: {b}
                </label>
                <Slider
                  value={[b]}
                  onValueChange={(values: number[]) => setB(values[0])}
                  min={-5}
                  max={5}
                  step={1}
                  className="w-full"
                />
              </div>

              <Button
                onClick={() => setShowPoints(!showPoints)}
                variant={showPoints ? 'default' : 'outline'}
                className="w-full"
              >
                {showPoints ? 'Hide' : 'Show'} Valid Integer Points
              </Button>
            </div>

            <div className="space-y-4">
              <Alert>
                <AlertDescription>
                  <strong>How to use:</strong>
                  <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                    <li>Adjust parameters a and b to change the curve shape</li>
                    <li>Green dots show valid points on the curve</li>
                    <li>Click on a point to select it (shown in red)</li>
                    <li>The curve must satisfy: 4a³ + 27b² ≠ 0</li>
                  </ul>
                </AlertDescription>
              </Alert>

              {selectedPoint && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Selected Point</h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>x:</strong> {selectedPoint.x.toFixed(2)}<br />
                    <strong>y:</strong> {selectedPoint.y.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    This point satisfies: {selectedPoint.y.toFixed(2)}² = {selectedPoint.x.toFixed(2)}³ + {a}×{selectedPoint.x.toFixed(2)} + {b}
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
        <CardHeader>
          <CardTitle>Understanding the Curve</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <p>
              <strong>What you&apos;re seeing:</strong> The blue curve represents all possible points (x, y) 
              that satisfy the equation y² = x³ + ax + b.
            </p>
            <p>
              <strong>Why this shape?</strong> The curve is symmetric around the x-axis because if y is a 
              solution, then -y is also a solution (since we square y in the equation).
            </p>
            <p>
              <strong>Real-world difference:</strong> In actual cryptography, we use modular arithmetic 
              (numbers wrap around a prime p), which makes the curve look like scattered dots rather than 
              a smooth line, but the mathematical properties remain the same!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
