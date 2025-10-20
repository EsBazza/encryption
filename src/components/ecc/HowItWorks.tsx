'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock, Key, Eye, Shield } from 'lucide-react';

export function HowItWorks(): JSX.Element {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            What is Elliptic Curve Cryptography?
          </CardTitle>
          <CardDescription>
            ECC is a modern encryption method based on the mathematics of elliptic curves
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Elliptic Curve Cryptography (ECC) is a powerful encryption method used in modern security systems, 
            including cryptocurrencies like Bitcoin and Ethereum. It provides strong security with smaller key 
            sizes compared to traditional methods like RSA.
          </p>
          
          <Alert>
            <AlertDescription>
              <strong>Why ECC?</strong> A 256-bit ECC key provides the same security as a 3072-bit RSA key, 
              making it more efficient for mobile devices and blockchain applications!
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How Encryption & Decryption Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold">
                <Lock className="w-5 h-5" />
                <h3>Encryption Process</h3>
              </div>
              <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300 ml-4">
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">1.</span>
                  <span><strong>Generate Key Pair:</strong> Create a private key (secret number) and public key (point on the curve)</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">2.</span>
                  <span><strong>Encode Message:</strong> Convert your message into a number</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">3.</span>
                  <span><strong>Generate Random:</strong> Pick a random number (k)</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">4.</span>
                  <span><strong>Calculate Points:</strong> Compute C1 = k × G and C2 = message + k × PublicKey</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">5.</span>
                  <span><strong>Send Ciphertext:</strong> Send (C1, C2) to the recipient</span>
                </li>
              </ol>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold">
                <Key className="w-5 h-5" />
                <h3>Decryption Process</h3>
              </div>
              <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300 ml-4">
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">1.</span>
                  <span><strong>Receive Ciphertext:</strong> Get (C1, C2) from sender</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">2.</span>
                  <span><strong>Use Private Key:</strong> Multiply C1 by your private key: privateKey × C1</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">3.</span>
                  <span><strong>Subtract Points:</strong> Calculate message = C2 - (privateKey × C1)</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">4.</span>
                  <span><strong>Decode Message:</strong> Convert the point back to the original message</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">5.</span>
                  <span><strong>Read Message:</strong> You now have the decrypted message!</span>
                </li>
              </ol>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-2">
              <Eye className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">The Magic Behind It</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  The security comes from the <strong>Elliptic Curve Discrete Logarithm Problem</strong>: 
                  If you know that Q = k × P (where Q and P are points on the curve), it&apos;s extremely 
                  difficult to figure out k, even if you know Q and P. This makes it perfect for encryption!
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
        <CardHeader>
          <CardTitle>Key Concepts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Base Point (G)</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                A fixed point on the curve that everyone agrees to use as the starting point
              </p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Private Key</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                A secret random number that only you know - keep it safe!
              </p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Public Key</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                A point on the curve calculated as: PrivateKey × BasePoint - share this freely!
              </p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Point Addition</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Adding two points on the curve creates a third point - this is the core operation
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
