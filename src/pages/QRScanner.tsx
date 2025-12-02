import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QrCode, Camera, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

export default function QRScanner() {
  const [scanning, setScanning] = useState(false);
  const [lastScan, setLastScan] = useState<any>(null);

  const handleStartScan = () => {
    setScanning(true);
    // Mock scan after 2 seconds
    setTimeout(() => {
      const mockScan = {
        name: 'John Doe',
        memberId: 'MEM-12345',
        status: 'active',
        time: new Date().toLocaleTimeString()
      };
      setLastScan(mockScan);
      setScanning(false);
      toast.success('Check-in successful!');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navigation />

      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">QR Scanner</h1>
            <p className="text-muted-foreground">Scan member QR codes for check-in</p>
          </div>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-primary" />
                Scanner
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Scanner Area */}
              <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center relative overflow-hidden">
                {scanning ? (
                  <div className="text-center space-y-4">
                    <Camera className="h-16 w-16 mx-auto text-primary animate-pulse" />
                    <p className="text-sm text-muted-foreground">Scanning...</p>
                    <div className="absolute inset-0 border-4 border-primary/30 animate-pulse" />
                  </div>
                ) : (
                  <div className="text-center space-y-4 p-8">
                    <QrCode className="h-16 w-16 mx-auto text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Camera preview will appear here
                    </p>
                    <Button onClick={handleStartScan} className="shadow-primary">
                      <Camera className="h-4 w-4 mr-2" />
                      Start Scanning
                    </Button>
                  </div>
                )}
              </div>

              {/* Last Scan Result */}
              {lastScan && (
                <Card className="border-primary/50 bg-primary/5">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">Check-in Successful</h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>Member: {lastScan.name}</p>
                          <p>ID: {lastScan.memberId}</p>
                          <p>Time: {lastScan.time}</p>
                          <Badge variant="secondary" className="mt-2">{lastScan.status}</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Instructions */}
              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="font-semibold mb-3">Scanner Instructions:</h3>
                <ol className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary">1.</span>
                    <span>Click "Start Scanning" to activate camera</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary">2.</span>
                    <span>Position member's QR code within the frame</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary">3.</span>
                    <span>Wait for automatic scan confirmation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary">4.</span>
                    <span>Check-in will be logged in the system</span>
                  </li>
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Note */}
          <div className="text-center text-sm text-muted-foreground">
            <p>This is a UI demo. Real camera integration would use react-qr-reader or similar library.</p>
          </div>
        </div>
      </div>
    </div>
  );
}