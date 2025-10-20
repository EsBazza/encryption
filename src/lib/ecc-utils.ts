export interface Point {
  x: number;
  y: number;
}

export interface KeyPair {
  privateKey: number;
  publicKey: Point;
}

export interface EncryptedMessage {
  c1: Point;
  c2: Point[];
}

class ECCUtils {
  modInverse(a: number, m: number): number {
    a = ((a % m) + m) % m;
    for (let x = 1; x < m; x++) {
      if ((a * x) % m === 1) {
        return x;
      }
    }
    return 1;
  }

  mod(n: number, m: number): number {
    return ((n % m) + m) % m;
  }

  pointAddition(p1: Point, p2: Point, a: number, p: number): Point {
    if (p1.x === p2.x && p1.y === p2.y) {
      return this.pointDoubling(p1, a, p);
    }

    const slope = this.mod(
      (p2.y - p1.y) * this.modInverse(this.mod(p2.x - p1.x, p), p),
      p
    );

    const x3 = this.mod(slope * slope - p1.x - p2.x, p);
    const y3 = this.mod(slope * (p1.x - x3) - p1.y, p);

    return { x: x3, y: y3 };
  }

  pointDoubling(point: Point, a: number, p: number): Point {
    const slope = this.mod(
      (3 * point.x * point.x + a) * this.modInverse(2 * point.y, p),
      p
    );

    const x3 = this.mod(slope * slope - 2 * point.x, p);
    const y3 = this.mod(slope * (point.x - x3) - point.y, p);

    return { x: x3, y: y3 };
  }

  scalarMultiplication(point: Point, scalar: number, a: number, p: number): Point {
    if (scalar === 0) {
      return { x: 0, y: 0 };
    }

    if (scalar === 1) {
      return point;
    }

    if (scalar % 2 === 0) {
      const doubled = this.pointDoubling(point, a, p);
      return this.scalarMultiplication(doubled, scalar / 2, a, p);
    } else {
      const doubled = this.pointDoubling(point, a, p);
      const multiplied = this.scalarMultiplication(doubled, Math.floor(scalar / 2), a, p);
      return this.pointAddition(point, multiplied, a, p);
    }
  }

  isPointOnCurve(x: number, y: number, a: number, b: number): boolean {
    const leftSide = y * y;
    const rightSide = x * x * x + a * x + b;
    return Math.abs(leftSide - rightSide) < 0.0001;
  }

  findValidPoints(a: number, b: number, range: number): Point[] {
    const points: Point[] = [];
    
    for (let x = -range; x <= range; x++) {
      const ySquared = x * x * x + a * x + b;
      if (ySquared >= 0) {
        const y = Math.sqrt(ySquared);
        if (Number.isInteger(y) || Math.abs(y - Math.round(y)) < 0.01) {
          points.push({ x, y: Math.round(y) });
          if (y !== 0) {
            points.push({ x, y: -Math.round(y) });
          }
        }
      }
    }
    
    return points;
  }

  findValidPointsModulo(a: number, b: number, p: number): Point[] {
    const points: Point[] = [];
    
    for (let x = 0; x < p; x++) {
      const ySquared = this.mod(x * x * x + a * x + b, p);
      
      for (let y = 0; y < p; y++) {
        if (this.mod(y * y, p) === ySquared) {
          points.push({ x, y });
        }
      }
    }
    
    return points;
  }

  generateKeyPair(basePoint: Point, a: number, p: number): KeyPair {
    const privateKey = Math.floor(Math.random() * 20) + 5;
    const publicKey = this.scalarMultiplication(basePoint, privateKey, a, p);
    
    return {
      privateKey,
      publicKey
    };
  }

  encryptMessage(message: string, publicKey: Point, basePoint: Point, a: number, p: number): EncryptedMessage {
    const k = Math.floor(Math.random() * 15) + 3;
    
    const c1 = this.scalarMultiplication(basePoint, k, a, p);
    
    const messageNumbers = message.split('').map((c: string) => c.charCodeAt(0));
    const c2Points: Point[] = [];
    
    messageNumbers.forEach((charCode: number) => {
      const messagePoint: Point = { x: charCode % p, y: (charCode * 2) % p };
      const sharedSecret = this.scalarMultiplication(publicKey, k, a, p);
      const c2 = this.pointAddition(messagePoint, sharedSecret, a, p);
      c2Points.push(c2);
    });

    return {
      c1,
      c2: c2Points
    };
  }

  decryptMessage(encryptedMsg: EncryptedMessage, privateKey: number, a: number, p: number): string {
    const sharedSecret = this.scalarMultiplication(encryptedMsg.c1, privateKey, a, p);
    
    const negatedSecret: Point = {
      x: sharedSecret.x,
      y: p - sharedSecret.y
    };

    const decryptedChars: string[] = [];

    encryptedMsg.c2.forEach((c2Point: Point) => {
      const messagePoint = this.pointAddition(c2Point, negatedSecret, a, p);
      const charCode = messagePoint.x;
      decryptedChars.push(String.fromCharCode(charCode));
    });

    return decryptedChars.join('');
  }
}

export const eccUtils = new ECCUtils();
