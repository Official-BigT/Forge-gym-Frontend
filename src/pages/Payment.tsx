import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CreditCard, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

export default function Payment() {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    
    // Mock payment processing
    setTimeout(() => {
      setProcessing(false);
      setShowSuccess(true);
      toast.success('Payment successful!');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navigation />

      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Badge className="mb-4">Checkout</Badge>
            <h1 className="text-3xl font-bold mb-2">Complete Your Purchase</h1>
            <p className="text-muted-foreground">Secure payment powered by Stripe</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <Card className="lg:col-span-2 shadow-card">
              <CardHeader>
                <CardTitle>Payment Information</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Payment Method Selection */}
                <div className="space-y-4 mb-6">
                  <Label>Payment Method</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'card', name: 'Card' },
                      { id: 'paystack', name: 'Paystack' },
                      { id: 'flutterwave', name: 'Flutterwave' }
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`p-3 border rounded-lg transition-colors ${
                          paymentMethod === method.id
                            ? 'border-primary bg-primary/10'
                            : 'hover:border-primary/50'
                        }`}
                      >
                        {method.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Payment Form */}
                {paymentMethod === 'card' && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <div className="relative">
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                          required
                        />
                        <CreditCard className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cardName">Cardholder Name</Label>
                      <Input
                        id="cardName"
                        placeholder="John Doe"
                        value={formData.cardName}
                        onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          value={formData.expiry}
                          onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          type="password"
                          maxLength={3}
                          value={formData.cvv}
                          onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full shadow-primary"
                      disabled={processing}
                    >
                      {processing ? 'Processing...' : 'Pay Now'}
                    </Button>
                  </form>
                )}

                {/* Other Payment Methods */}
                {(paymentMethod === 'paystack' || paymentMethod === 'flutterwave') && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">
                      {paymentMethod === 'paystack' ? 'Paystack' : 'Flutterwave'} integration coming soon
                    </p>
                    <Button variant="outline" onClick={() => setPaymentMethod('card')}>
                      Use Card Instead
                    </Button>
                  </div>
                )}

                <div className="mt-6 text-xs text-center text-muted-foreground">
                  <p>Your payment information is secure and encrypted</p>
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="shadow-card h-fit">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Premium Plan</span>
                    <span className="font-medium">$49.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">$5.00</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-bold">
                    <span>Total</span>
                    <span>$54.99</span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3 space-y-2 text-sm">
                  <p className="font-medium">What's included:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Unlimited gym access</li>
                    <li>• Group classes</li>
                    <li>• Sauna & steam room</li>
                    <li>• 1 PT session/month</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center">
              <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
              Payment Successful!
            </DialogTitle>
            <DialogDescription className="text-center space-y-4">
              <p>Your subscription has been activated.</p>
              <p className="text-sm text-muted-foreground">
                You will receive a confirmation email shortly.
              </p>
              <Button className="w-full" onClick={() => setShowSuccess(false)}>
                Go to Dashboard
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}