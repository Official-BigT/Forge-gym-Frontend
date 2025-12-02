import { Link } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Dumbbell, Users, Trophy, Clock, Star, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden hero-bg min-h-[90vh] flex items-center">
        <div className="container mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30" variant="secondary">
              <Trophy className="h-3 w-3 mr-1" />
              #1 Rated Gym in the City
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
              Forge Your <span className="text-gradient">Best Self</span>
            </h1>
            <p className="text-xl text-white/80">
              State-of-the-art facilities, expert trainers, and a community that pushes you to achieve greatness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/register">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="shadow-primary animate-pulse-glow">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.div>
              </Link>
              <Link to="/plans">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    View Plans
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '2000+', label: 'Active Members' },
              { icon: Dumbbell, value: '50+', label: 'Equipment Types' },
              { icon: Trophy, value: '15+', label: 'Expert Trainers' },
              { icon: Clock, value: '24/7', label: 'Access' }
            ].map((stat, index) => (
              <div key={index} className="text-center space-y-2 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <stat.icon className="h-8 w-8 mx-auto text-primary" />
                <div className="text-3xl md:text-4xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Forge Gym?</h2>
            <p className="text-muted-foreground text-lg">Everything you need to reach your fitness goals</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Premium Equipment',
                description: 'Latest cardio and strength training equipment from top brands',
                icon: Dumbbell
              },
              {
                title: 'Expert Trainers',
                description: 'Certified professionals dedicated to your success',
                icon: Users
              },
              {
                title: 'Flexible Classes',
                description: 'From HIIT to yoga, find the perfect class for you',
                icon: Clock
              }
            ].map((feature, index) => (
              <Card key={index} className="shadow-card hover:shadow-primary transition-shadow animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground text-lg">Choose the plan that works for you</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Basic', price: '$29.99', features: ['Gym access', 'Locker room', 'Basic equipment'] },
              { name: 'Premium', price: '$49.99', features: ['All Basic features', 'Group classes', 'Sauna access', '1 PT session'], popular: true },
              { name: 'Elite', price: '$79.99', features: ['All Premium features', 'Unlimited PT', 'Nutrition plans', '24/7 access'] }
            ].map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'border-primary shadow-primary' : 'shadow-card'}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                    Most Popular
                  </Badge>
                )}
                <CardContent className="pt-6 space-y-4">
                  <h3 className="text-2xl font-bold text-center">{plan.name}</h3>
                  <div className="text-center">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <ul className="space-y-2">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/plans" className="block">
                    <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                      Choose Plan
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What Our Members Say</h2>
            <p className="text-muted-foreground text-lg">Join thousands of satisfied members</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Mike Johnson', role: 'Lost 30lbs', text: 'Best decision I ever made. The trainers are amazing and the community is so supportive!' },
              { name: 'Sarah Williams', role: 'Marathon Runner', text: 'Forge Gym helped me achieve my goal of running a marathon. The facilities are top-notch.' },
              { name: 'David Chen', role: 'Bodybuilder', text: 'The equipment selection is incredible. I have everything I need to reach my strength goals.' }
            ].map((testimonial, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 gradient-hero text-white">
        <div className="container mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">Ready to Transform?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Start your fitness journey today with a 7-day free trial. No credit card required.
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="shadow-lg">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}