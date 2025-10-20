'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { eccUtils, type Point, type KeyPair, type EncryptedMessage } from '@/lib/ecc-utils';
import { Lock, Unlock, Key, RefreshCw, Copy, Check } from 'lucide-react';

export function EncryptionDemo(): JSX.Element {
  const [a] = useState<number>(2);
  const [b] = useState<number>(3);
  const [p] = useState<number>(97);
  const [basePoint] = useState<Point>({ x: 3, y: 6 });

  const [keyPair, setKeyPair] = useState<KeyPair | null>(null);
  const [message, setMessage] = useState<string>('Hello World!');
  const [encryptedMsg, setEncryptedMsg] = useState<EncryptedMessage | null>(null);
  const [decryptedMsg, setDecryptedMsg] = useState<string>('');
  const [encryptionSteps, setEncryptionSteps] = useState<string[]>([]);
  const [decryptionSteps, setDecryptionSteps] = useState<string[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  const generateKeys = (): void => {
    const privateKey = Math.floor(Math.random() * 20) + 5;
    const publicKey = eccUtils.scalarMultiplication(basePoint, privateKey, a, p);
    
    const newKeyPair: KeyPair = {
      privateKey,
      publicKey
    };
    
    setKeyPair(newKeyPair);
    setEncryptedMsg(null);
    setDecryptedMsg('');
    setEncryptionSteps([
      '✅ Key Pair Generated!',
      '',
      `📍 Base Point (G): (${basePoint.x}, ${basePoint.y})`,
      `🔑 Private Key: ${privateKey} (keep this secret!)`,
      `🔓 Public Key: ${privateKey} × G = (${publicKey.x}, ${publicKey.y})`,
      '',
      '💡 The public key is shared with everyone.',
      '🔒 The private key must never be revealed!',
      '',
      'Anyone can use your public key to encrypt messages,',
      'but only you (with the private key) can decrypt them.'
    ]);
  };

  const encryptMessage = (): void => {
    if (!keyPair) return;

    const messageNumbers = message.split('').map((c: string) => c.charCodeAt(0));
    const k = Math.floor(Math.random() * 15) + 3;
    
    const c1 = eccUtils.scalarMultiplication(basePoint, k, a, p);
    
    const encodedMessages: Point[] = [];
    const c2Points: Point[] = [];
    
    messageNumbers.forEach((charCode: number) => {
      const messagePoint: Point = { x: charCode % p, y: (charCode * 2) % p };
      encodedMessages.push(messagePoint);
      
      const sharedSecret = eccUtils.scalarMultiplication(keyPair.publicKey, k, a, p);
      const c2 = eccUtils.pointAddition(messagePoint, sharedSecret, a, p);
      c2Points.push(c2);
    });

    const encrypted: EncryptedMessage = {
      c1,
      c2: c2Points
    };
    
    setEncryptedMsg(encrypted);
    setDecryptedMsg('');
    
    setEncryptionSteps([
      '🔐 ENCRYPTION PROCESS',
      '═══════════════════════════════════',
      '',
      `📝 Original Message: "${message}"`,
      `📊 Message as numbers: [${messageNumbers.join(', ')}]`,
      '',
      '⚙️  Step 1: Generate random number k',
      `   k = ${k} (this is temporary and secret)`,
      '',
      '⚙️  Step 2: Calculate C1 (sent with ciphertext)',
      `   C1 = k × G (base point)`,
      `   C1 = ${k} × (${basePoint.x}, ${basePoint.y})`,
      `   C1 = (${c1.x}, ${c1.y})`,
      '',
      '⚙️  Step 3: Calculate shared secret',
      `   Shared Secret = k × PublicKey`,
      `   Shared Secret = ${k} × (${keyPair.publicKey.x}, ${keyPair.publicKey.y})`,
      '',
      '⚙️  Step 4: Encrypt each character',
      '   For each character:',
      '     - Encode character as a point on the curve',
      '     - Add shared secret to message point',
      '     - This gives us C2 (the encrypted data)',
      '',
      `✅ Encrypted! C1 = (${c1.x}, ${c1.y})`,
      `   C2 contains ${c2Points.length} encrypted points`,
      '',
      '📤 Send (C1, C2) to the recipient'
    ]);
  };

  const decryptMessage = (): void => {
    if (!keyPair || !encryptedMsg) return;

    const sharedSecret = eccUtils.scalarMultiplication(
      encryptedMsg.c1,
      keyPair.privateKey,
      a,
      p
    );

    const negatedSecret: Point = {
      x: sharedSecret.x,
      y: p - sharedSecret.y
    };

    const decryptedChars: string[] = [];
    const recoveredNumbers: number[] = [];

    encryptedMsg.c2.forEach((c2Point: Point) => {
      const messagePoint = eccUtils.pointAddition(c2Point, negatedSecret, a, p);
      const charCode = messagePoint.x;
      recoveredNumbers.push(charCode);
      decryptedChars.push(String.fromCharCode(charCode));
    });

    const decrypted = decryptedChars.join('');
    setDecryptedMsg(decrypted);

    setDecryptionSteps([
      '🔓 DECRYPTION PROCESS',
      '═══════════════════════════════════',
      '',
      '📥 Received encrypted message (C1, C2)',
      `   C1 = (${encryptedMsg.c1.x}, ${encryptedMsg.c1.y})`,
      `   C2 = ${encryptedMsg.c2.length} encrypted points`,
      '',
      '⚙️  Step 1: Calculate shared secret using private key',
      `   Shared Secret = PrivateKey × C1`,
      `   Shared Secret = ${keyPair.privateKey} × (${encryptedMsg.c1.x}, ${encryptedMsg.c1.y})`,
      `   Shared Secret = (${sharedSecret.x}, ${sharedSecret.y})`,
      '',
      '⚙️  Step 2: Negate the shared secret',
      `   -Shared Secret = (${negatedSecret.x}, ${negatedSecret.y})`,
      '',
      '⚙️  Step 3: Decrypt each character',
      '   For each encrypted point in C2:',
      '     - Add negated shared secret to encrypted point',
      '     - This removes the encryption layer',
      '     - Decode point back to character',
      '',
      `📊 Recovered numbers: [${recoveredNumbers.join(', ')}]`,
      `📝 Decrypted Message: "${decrypted}"`,
      '',
      '✅ Decryption successful!',
      '',
      '💡 Why it works:',
      '   C2 - (privateKey × C1) = ',
      '   (message + k × publicKey) - (privateKey × k × G) =',
      '   (message + k × privateKey × G) - (privateKey × k × G) =',
      '   message ✨'
    ]);
  };

  const copyEncrypted = (): void => {
    if (!encryptedMsg) return;
    const text = `C1: (${encryptedMsg.c1.x}, ${encryptedMsg.c1.y})\nC2: ${encryptedMsg.c2.length} points`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Alert>
        <AlertDescription>
          <strong>How it works:</strong> First generate a key pair, then encrypt your message, 
          and finally decrypt it using the private key. Each step shows detailed explanations!
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5 text-purple-600" />
            Step 1: Generate Key Pair
          </CardTitle>
          <CardDescription>
            Create a private key (secret) and public key (shareable)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button onClick={generateKeys} className="flex-1">
              <RefreshCw className="w-4 h-4 mr-2" />
              Generate New Key Pair
            </Button>
          </div>

          {keyPair && (
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-red-600" />
                  Private Key (Secret!)
                </h4>
                <p className="text-2xl font-mono text-gray-700 dark:text-gray-300">
                  {keyPair.privateKey}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  Never share this!
                </p>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                  <Unlock className="w-4 h-4 text-green-600" />
                  Public Key (Share freely!)
                </h4>
                <p className="text-sm font-mono text-gray-700 dark:text-gray-300">
                  ({keyPair.publicKey.x}, {keyPair.publicKey.y})
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  Anyone can use this to encrypt
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-green-600" />
            Step 2: Encrypt Message
          </CardTitle>
          <CardDescription>
            Encrypt a message using the public key
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="message">Your Message</Label>
            <Input
              id="message"
              value={message}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMessage(e.target.value)}
              placeholder="Enter message to encrypt"
              className="mt-1"
            />
          </div>

          <Button 
            onClick={encryptMessage} 
            disabled={!keyPair || !message}
            className="w-full"
          >
            <Lock className="w-4 h-4 mr-2" />
            Encrypt Message
          </Button>

          {encryptedMsg && (
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Encrypted Data</h4>
                <Button variant="ghost" size="sm" onClick={copyEncrypted}>
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
              <div className="space-y-2 text-sm font-mono text-gray-700 dark:text-gray-300">
                <p><strong>C1:</strong> ({encryptedMsg.c1.x}, {encryptedMsg.c1.y})</p>
                <p><strong>C2:</strong> {encryptedMsg.c2.length} encrypted points</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Unlock className="w-5 h-5 text-purple-600" />
            Step 3: Decrypt Message
          </CardTitle>
          <CardDescription>
            Decrypt the message using the private key
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={decryptMessage} 
            disabled={!encryptedMsg}
            className="w-full"
          >
            <Unlock className="w-4 h-4 mr-2" />
            Decrypt Message
          </Button>

          {decryptedMsg && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Decrypted Message</h4>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                &quot;{decryptedMsg}&quot;
              </p>
              {decryptedMsg === message && (
                <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                  ✅ Successfully decrypted! Message matches original.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {encryptionSteps.length > 0 && (
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
          <CardHeader>
            <CardTitle>Encryption Steps Explained</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={encryptionSteps.join('\n')}
              readOnly
              className="font-mono text-sm h-96 bg-white dark:bg-gray-800"
            />
          </CardContent>
        </Card>
      )}

      {decryptionSteps.length > 0 && (
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
          <CardHeader>
            <CardTitle>Decryption Steps Explained</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={decryptionSteps.join('\n')}
              readOnly
              className="font-mono text-sm h-96 bg-white dark:bg-gray-800"
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
