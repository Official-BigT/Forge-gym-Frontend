import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Star } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { toast } from '@/components/ui/sonner';

export default function Plans() {
  const { plans } = useApp();

  const handleSelectPlan = (planName: string) => {
    toast.success(`${planName} plan selected!`, {
      description: 'Redirecting to checkout...'
    });
  };

  const planFeatures: Record<string, string[]> = {
    'Basic': [
      'Access to gym floor',
      'Locker room access',
      'Basic cardio equipment',
      'Free weights area',
      'Mobile app access',
      'Open gym hours'
    ],
    'Premium': [
      'All Basic features',
      'Unlimited group classes',
      'Sauna & steam room',
      '1 personal training session/month',
      'Nutrition consultation',
      'Guest passes (2/month)',
      'Priority class booking'
    ],
    'Elite': [
      'All Premium features',
      'Unlimited personal training',
      'Custom meal plans',
      '24/7 gym access',
      'Private locker',
      'Massage therapy (2/month)',
      'Unlimited guest passes',
      'VIP events access'
    ]
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <Badge className="mb-4">Pricing Plans</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Choose Your <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Perfect Plan</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Flexible membership options to fit your fitness goals and lifestyle
            </p>
          </div>

          {/* Monthly Plans */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">Monthly Plans</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <Card 
                  key={plan.id} 
                  className={`relative shadow-card hover:shadow-primary transition-all ${
                    plan.name === 'Premium' ? 'border-primary md:scale-105' : ''
                  }`}
                >
                  {plan.name === 'Premium' && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">${(plan.price / 100).toFixed(2)}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {planFeatures[plan.name]?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full shadow-primary" 
                      variant={plan.name === 'Premium' ? 'default' : 'outline'}
                      onClick={() => handleSelectPlan(plan.name)}
                    >
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quarterly Plans */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">Quarterly Plans (Save 10%)</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan) => (
                <Card key={`q-${plan.id}`} className="shadow-card hover:shadow-primary transition-all">
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">
                        ${((plan.price * 3 * 0.9) / 100).toFixed(2)}
                      </span>
                      <span className="text-muted-foreground">/3 months</span>
                    </div>
                    <Badge variant="secondary" className="w-fit">Save 10%</Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {planFeatures[plan.name]?.slice(0, 4).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full" 
                      variant="outline"
                      onClick={() => handleSelectPlan(`${plan.name} Quarterly`)}
                    >
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Annual Plans */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-center">Annual Plans (Save 20%)</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan) => (
                <Card key={`a-${plan.id}`} className="shadow-card hover:shadow-primary transition-all">
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">
                        ${((plan.price * 12 * 0.8) / 100).toFixed(2)}
                      </span>
                      <span className="text-muted-foreground">/year</span>
                    </div>
                    <Badge variant="secondary" className="w-fit">Save 20%</Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {planFeatures[plan.name]?.slice(0, 4).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full" 
                      variant="outline"
                      onClick={() => handleSelectPlan(`${plan.name} Annual`)}
                    >
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Features Comparison */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold mb-8 text-center">Compare All Features</h2>
            <Card className="shadow-card overflow-x-auto">
              <CardContent className="p-0">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold">Feature</th>
                      <th className="text-center p-4 font-semibold">Basic</th>
                      <th className="text-center p-4 font-semibold">Premium</th>
                      <th className="text-center p-4 font-semibold">Elite</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[
                      'Gym floor access',
                      'Group classes',
                      'Sauna access',
                      'Personal training',
                      'Nutrition plans',
                      '24/7 access',
                      'Guest passes'
                    ].map((feature, i) => (
                      <tr key={i}>
                        <td className="p-4 font-medium">{feature}</td>
                        <td className="p-4 text-center">
                          {i === 0 ? <CheckCircle2 className="h-5 w-5 text-primary mx-auto" /> : '-'}
                        </td>
                        <td className="p-4 text-center">
                          {i <= 3 ? <CheckCircle2 className="h-5 w-5 text-primary mx-auto" /> : '-'}
                        </td>
                        <td className="p-4 text-center">
                          <CheckCircle2 className="h-5 w-5 text-primary mx-auto" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}