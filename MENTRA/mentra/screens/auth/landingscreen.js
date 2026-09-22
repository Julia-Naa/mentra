import { View, Text } from "react-native";
import { SafeAreaView, ScrollView } from "react-native";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/Hero";
import WhyMentra from "../../components/WhyMentra";
import HowItWorks from "../../components/HowItWorks";
import StudentChallenges from "../../components/StudentChallenges";
import Testimonials from "../../components/Testimonials";
import FAQ from "../../components/FAQ";
import CTASection from "../../components/CTASection";
import Footer from "../../components/Footer";


export default function LandingScreen({ onLogin, onSignup }) {
  return (
     
      <SafeAreaView style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Navbar
          onLogin={onLogin}
          onSignup={onSignup}
          onHome={() => {}}
        />

        <HeroSection
          onLogin={onLogin}
          onSignup={onSignup}
        />

        <WhyMentra />

        <HowItWorks />

        <StudentChallenges />

        <Testimonials />

        <FAQ />

        <CTASection
          onSignup={onSignup}
        />

        <Footer />

      </ScrollView>
    </SafeAreaView>
  );
}