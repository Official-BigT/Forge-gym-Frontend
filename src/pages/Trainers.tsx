import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Star, Award, Calendar } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { toast } from '@/components/ui/sonner';

export default function Trainers() {
  const { trainers } = useApp();

  const handleBookTrainer = (name: string) => {
    toast.success(`Booking request sent to ${name}!`);
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4">Our Team</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Meet Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Expert Trainers</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Certified professionals dedicated to helping you achieve your fitness goals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {trainers.map((trainer) => (
              <Card key={trainer.id} className="shadow-card hover:shadow-primary transition-all">
                <CardContent className="pt-6 text-center space-y-4">
                  <Avatar className="w-24 h-24 mx-auto">
                    <AvatarImage src={trainer.avatar} alt={trainer.name} />
                    <AvatarFallback>{trainer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h3 className="text-xl font-bold mb-1">{trainer.name}</h3>
                    <Badge variant="secondary" className="mb-3">
                      <Award className="h-3 w-3 mr-1" />
                      {trainer.specialty}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground">{trainer.bio}</p>

                  <div className="flex items-center justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(trainer.rating)
                            ? 'fill-primary text-primary'
                            : 'text-muted'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm font-medium">{trainer.rating}</span>
                  </div>

                  <div className="pt-4 space-y-2">
                    <Button className="w-full shadow-primary" onClick={() => handleBookTrainer(trainer.name)}>
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Session
                    </Button>
                    <Button className="w-full" variant="outline">
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certifications Section */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold mb-8 text-center">Our Certifications</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['ACE Certified', 'NASM Certified', 'CrossFit Level 1', 'Yoga Alliance'].map((cert, i) => (
                <Card key={i} className="shadow-card">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div className="font-semibold">{cert}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}