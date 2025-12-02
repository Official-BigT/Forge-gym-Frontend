import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QrCode, Download, Share2 } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { toast } from '@/components/ui/sonner';

export default function DashboardQR() {
  const { user } = useApp();

  const handleDownload = () => {
    toast.success('QR code downloaded');
  };

  const handleShare = () => {
    toast.success('QR code link copied to clipboard');
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">My QR Code</h1>
          <p className="text-muted-foreground">Use this QR code to check in at the gym</p>
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Your Check-in Code</span>
              <Badge>Active</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* QR Code Display */}
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-64 h-64 bg-background border-4 border-primary/20 rounded-2xl flex items-center justify-center mb-4 shadow-primary">
                <div className="text-center space-y-2">
                  <QrCode className="h-40 w-40 mx-auto text-primary" />
                  <p className="text-sm text-muted-foreground">Scan at entrance</p>
                </div>
              </div>

              {/* Member Info */}
              <div className="text-center mb-6">
                <p className="font-semibold text-lg">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                <p className="text-xs text-muted-foreground mt-2 font-mono bg-muted px-3 py-1 rounded inline-block">
                  {user?.qrToken}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 w-full max-w-md">
                <Button variant="outline" className="flex-1" onClick={handleDownload}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" className="flex-1" onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-muted/50 rounded-lg p-4">
              <h3 className="font-semibold mb-3">How to use:</h3>
              <ol className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-primary">1.</span>
                  <span>Open this page on your phone when arriving at the gym</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-primary">2.</span>
                  <span>Show your QR code to the scanner at the entrance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-primary">3.</span>
                  <span>Wait for the green confirmation light</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-primary">4.</span>
                  <span>Your check-in will be logged automatically</span>
                </li>
              </ol>
            </div>

            {/* Tips */}
            <div className="space-y-2 text-sm">
              <p className="font-semibold">Tips:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Increase screen brightness for better scanning</li>
                <li>• Keep your membership active to use this code</li>
                <li>• This code is unique to you - do not share</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}