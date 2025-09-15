import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Star, Trophy, Target } from 'lucide-react';
import WelcomePage from './WelcomePage';
import UsernamePage from './UsernamePage';
import SchoolInfoPage from './SchoolInfoPage';
import SubjectChoicePage from './SubjectChoicePage';
import AuthPage from './AuthPage';

interface OnboardingData {
  username: string;
  schoolName: string;
  class: string;
  subjects: string[];
}

const OnboardingFlow: React.FC = () => {
  const floatingElements = [
    { icon: BookOpen, delay: '0s', duration: '6s' },
    { icon: Star, delay: '1s', duration: '4s' },
    { icon: Trophy, delay: '2s', duration: '5s' },
    { icon: Target, delay: '3s', duration: '7s' },
  ];

  const [currentStep, setCurrentStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    username: '',
    schoolName: '',
    class: '',
    subjects: []
  });

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const updateData = (data: Partial<OnboardingData>) => {
    setOnboardingData(prev => ({ ...prev, ...data }));
  };

  const completeOnboarding = (authData: { email?: string; password?: string }) => {
    console.log('Onboarding completed with data:', { ...onboardingData, ...authData });
    alert(`Welcome to GyaanSagar! 🎉\n\nUsername: ${onboardingData.username}\nSchool: ${onboardingData.schoolName}\nClass: ${onboardingData.class}\nSubjects: ${onboardingData.subjects.join(', ')}`);
  };

  const pageVariants = {
    initial: { opacity: 0, x: 300 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -300 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.6
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#1B263B] to-[#415A77] text-white overflow-x-hidden relative">
      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {floatingElements.map((element, index) => {
          const Icon = element.icon;
          return (
            <motion.div
              key={index}
              className="absolute text-white/10"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: element.delay,
                animationDuration: element.duration,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, 20, 0],
                rotate: [0, 10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: parseFloat(element.duration.replace('s', '')),
                repeat: Infinity,
                ease: "easeInOut",
                delay: parseFloat(element.delay.replace('s', '')),
              }}
            >
              <Icon size={40} />
            </motion.div>
          );
        })}
      </div>

      {/* Progress Indicator */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-4 bg-[#1B263B]/80 backdrop-blur-sm px-6 py-3 rounded-full border border-[#778DA9]/20 shadow-lg">
          {[1, 2, 3, 4, 5].map((step) => (
            <React.Fragment key={step}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  step === currentStep 
                    ? 'bg-[#415A77] text-[#E0E1DD] scale-110 shadow-md' 
                    : step < currentStep 
                      ? 'bg-[#778DA9] text-[#1B263B]'
                      : 'bg-[#1B263B] border-2 border-[#778DA9]/40 text-[#778DA9]'
                }`}
              >
                {step}
              </div>
              {step < 5 && (
                <div 
                  className={`w-8 h-0.5 transition-all duration-300 ${
                    step < currentStep ? 'bg-[#778DA9]' : 'bg-[#778DA9]/30'
                  }`} 
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-24 pb-8 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial="initial"
            animate="in" 
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-[calc(100vh-8rem)]"
          >
            {currentStep === 1 && (
              <WelcomePage onNext={nextStep} />
            )}
            {currentStep === 2 && (
              <UsernamePage 
                onNext={nextStep}
                onUpdateData={updateData}
                username={onboardingData.username}
              />
            )}
            {currentStep === 3 && (
              <SchoolInfoPage 
                onNext={nextStep}
                onUpdateData={updateData}
                data={onboardingData}
              />
            )}
            {currentStep === 4 && (
              <SubjectChoicePage 
                onNext={nextStep}
                onUpdateData={updateData}
                selectedSubjects={onboardingData.subjects}
              />
            )}
            {currentStep === 5 && (
              <AuthPage 
                onComplete={completeOnboarding}
                userData={onboardingData}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OnboardingFlow;