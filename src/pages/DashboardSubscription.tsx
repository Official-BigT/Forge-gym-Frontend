import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Link } from 'react-router-dom';
import { toast } from '@/components/ui/sonner';

export default function DashboardSubscription() {
  const { subscriptions, plans, user } = useApp();
  const userSubscription = subscriptions.find(s => s.memberId === user?.id);
  const currentPlan = plans.find(p => p.id === userSubscription?.planId);

  const handleCancelSubscription = () => {
    toast.error('Subscription cancellation feature');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Subscription Management</h1>
          <p className="text-muted-foreground">Manage your membership plan and billing</p>
        </div>

        {/* Current Plan */}
        <Card className="shadow-card border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Current Plan</span>
              <Badge variant={userSubscription?.status === 'active' ? 'default' : 'secondary'}>
                {userSubscription?.status || 'No Plan'}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold">{currentPlan?.name || 'No Plan'}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  ${((currentPlan?.price || 0) / 100).toFixed(2)}/month
                </p>
              </div>
              <Link to="/plans">
                <Button variant="outline">Change Plan</Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Next Billing Date</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(userSubscription?.endDate || '').toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CreditCard className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Payment Method</p>
                  <p className="text-sm text-muted-foreground">•••• •••• •••• 4242</p>
                </div>
              </div>
            </div>

            {userSubscription?.autoRenew && (
              <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-sm">Auto-renewal is enabled</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Features Included */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Features Included</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {currentPlan?.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Billing History */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Billing History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { date: '2025-11-01', amount: 49.99, status: 'paid' },
                { date: '2025-10-01', amount: 49.99, status: 'paid' },
                { date: '2025-09-01', amount: 49.99, status: 'paid' },
              ].map((invoice, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">${invoice.amount.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">{invoice.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{invoice.status}</Badge>
                    <Button variant="ghost" size="sm">Download</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <CreditCard className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-medium">Visa ending in 4242</p>
                  <p className="text-sm text-muted-foreground">Expires 12/2025</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => toast.info('Update payment method')}>
                Update
              </Button>
            </div>
            <Button variant="outline" className="w-full" onClick={() => toast.info('Add new payment method')}>
              Add New Payment Method
            </Button>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="shadow-card border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Cancel Subscription
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Canceling your subscription will end your access at the end of the current billing period.
              You can reactivate anytime before that date.
            </p>
            <Button variant="destructive" onClick={handleCancelSubscription}>
              Cancel Subscription
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}