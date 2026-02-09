import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/Footer";
import BackButton from "@/components/BackButton";
import { ArrowRight } from "lucide-react";

const BecomeMentor = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    specialization: "",
    experience: "",
    linkedinProfile: "",
    chargesPerMonth: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Send form data to backend
    console.log("Mentor form submitted:", formData);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-6">
        <BackButton fallbackPath="/" />
      </div>

      {/* Form Section */}
      <section className="py-6 sm:py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="mb-4 text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                <span className="bg-gradient-to-br from-logo-teal to-logo-blue bg-clip-text text-transparent">
                  Become a Mentor
                </span>
              </h1>
              <p className="text-base text-foreground/70">
                Guide the next generation of AI professionals and earn while making an impact
              </p>
            </div>

            {submitted ? (
              <div className="text-center p-8 sm:p-10 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border-2 border-blue-200/30 dark:border-blue-800/30 shadow-lg">
                <h2 className="text-xl font-bold text-foreground mb-3">Thank You!</h2>
                <p className="text-sm text-foreground/70 mb-6">
                  We've received your application. Our team will review it and get back to you soon.
                </p>
                <Button
                  asChild
                  size="sm"
                  className="bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white text-xs"
                >
                  <Link to="/">Return Home</Link>
                </Button>
              </div>
            ) : (
              <div className="p-8 sm:p-10 rounded-xl border-2 border-logo-teal/20 bg-gradient-to-br from-blue-50/30 to-blue-50/10 dark:from-blue-950/10 dark:to-blue-950/5 shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="w-full text-sm h-10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="w-full text-sm h-10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Specialization
                  </label>
                  <Textarea
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    placeholder="e.g., AI, Machine Learning, Data Science, Python Development..."
                    required
                    className="w-full text-sm resize-none min-h-[70px]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Years of Experience & Background
                  </label>
                  <Textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="e.g., 8+ years in software engineering, worked at leading tech companies..."
                    required
                    className="w-full text-sm resize-none min-h-[70px]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    LinkedIn / Portfolio
                  </label>
                  <Input
                    type="url"
                    name="linkedinProfile"
                    value={formData.linkedinProfile}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/yourprofile"
                    required
                    className="w-full text-sm h-10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Charges per Month ($)
                  </label>
                  <Input
                    type="number"
                    name="chargesPerMonth"
                    value={formData.chargesPerMonth}
                    onChange={handleChange}
                    placeholder="e.g., 100"
                    min="0"
                    step="0.01"
                    required
                    className="w-full text-sm h-10"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-logo-teal to-logo-blue hover:from-logo-teal/90 hover:to-logo-blue/90 text-white font-semibold text-base h-11 mt-2"
                >
                  Submit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BecomeMentor;
