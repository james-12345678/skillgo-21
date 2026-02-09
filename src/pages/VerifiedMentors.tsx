import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import PaymentForm from "@/components/PaymentForm";

interface Mentor {
  id: number;
  name: string;
  specialization: string;
  bio: string;
  rating: number;
  experience: string;
  price: number;
  image: string;
}

const mentors: Mentor[] = [
  {
    id: 1,
    name: "Sarah Chen",
    specialization: "AI & Machine Learning",
    bio: "Senior ML Engineer at a Fortune 500 tech company with 8+ years of experience in building scalable AI systems.",
    rating: 4.9,
    experience: "8+ years",
    price: 10000,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "James Kipchoge",
    specialization: "Data Science & Analytics",
    bio: "Data Science Lead helping startups leverage data-driven decision making. Certified data scientist and former analyst at leading tech firms.",
    rating: 4.8,
    experience: "6+ years",
    price: 8000,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    specialization: "Python & Web Development",
    bio: "Full-stack developer and open-source contributor. Passionate about mentoring developers and building production-ready applications.",
    rating: 4.7,
    experience: "5+ years",
    price: 7000,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
];

const VerifiedMentors = () => {
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  const handlePayToStart = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowPayment(true);
  };

  // Show payment form when a mentor is selected
  if (showPayment && selectedMentor) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-12">
          <Button
            onClick={() => setShowPayment(false)}
            className="mb-4 bg-blue-600 hover:bg-blue-700"
          >
            ← Back
          </Button>

          <div className="max-w-2xl mx-auto">
            <PaymentForm
              courseTitle={selectedMentor.specialization}
              amount={selectedMentor.price}
              courseId={String(selectedMentor.id)}
              onCancel={() => setShowPayment(false)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-6">
        <BackButton fallbackPath="/" />
      </div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-br from-logo-teal to-logo-blue bg-clip-text text-transparent">
                Choose Your Mentor
              </span>
            </h1>
            <p className="text-sm sm:text-base text-foreground/80 leading-relaxed font-normal">
              Connect with verified industry experts who are committed to guiding your career growth. Get personalized mentorship on your schedule.
            </p>
          </div>

          {/* Filter/Sort Options */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 justify-center sm:justify-start">
              <span className="text-sm font-medium text-foreground">Sort by:</span>
              <select className="bg-transparent text-sm font-medium text-logo-teal outline-none cursor-pointer">
                <option>Rating (High to Low)</option>
                <option>Price (Low to High)</option>
                <option>Experience</option>
              </select>
            </div>
          </div>

          {/* Mentors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {mentors.map((mentor) => (
              <Card
                key={mentor.id}
                className="border border-logo-teal/20 bg-blue-50/30 dark:bg-blue-950/10 overflow-hidden flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-full h-48 overflow-hidden bg-gradient-to-br from-logo-teal/20 to-logo-blue/20">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <CardContent className="p-6 flex-1 flex flex-col text-center sm:text-left">
                  <div className="mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
                      {mentor.name}
                    </h3>
                    <p className="text-sm font-medium text-logo-teal mb-3">
                      {mentor.specialization}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3 justify-center sm:justify-start">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(mentor.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        {mentor.rating}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-foreground/80 mb-4 leading-relaxed flex-1">
                    {mentor.bio}
                  </p>

                  {/* Experience */}
                  <div className="mb-4 pb-4 border-b border-logo-teal/10">
                    <p className="text-xs text-foreground/60">Experience</p>
                    <p className="text-sm font-semibold text-foreground">
                      {mentor.experience}
                    </p>
                  </div>

                  {/* Price and CTA */}
                  <div className="space-y-3">
                    <div className="flex items-baseline gap-2 justify-center sm:justify-start">
                      <span className="text-2xl font-bold text-logo-teal">
                        KES {mentor.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-foreground/60">per month</span>
                    </div>

                    <Button
                      onClick={() => handlePayToStart(mentor)}
                      size="lg"
                      className="w-full bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white font-semibold text-sm py-6"
                    >
                      Pay to Start
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VerifiedMentors;
