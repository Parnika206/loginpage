import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';

interface AuthPageProps {
  onComplete: (authData: { email?: string; password?: string }) => void;
  userData: {
    username: string;
    schoolName: string;
    class: string;
    subjects: string[];
  };
}

const AuthPage: React.FC<AuthPageProps> = ({ onComplete, userData }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = () => {
    const newErrors = { email: '', password: '', confirmPassword: '' };
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Confirm password validation (only for signup)
    if (!isLogin) {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return !newErrors.email && !newErrors.password && (isLogin || !newErrors.confirmPassword);
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onComplete({
        email: formData.email,
        password: formData.password
      });
    }
  };

  const cardVariants = {
    initial: { opacity: 0, y: 50, scale: 0.9 },
    animate: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-full px-6 relative">
      <motion.div
        variants={cardVariants}
        initial="initial"
        animate="animate"
        className="w-full max-w-md"
      >
        <div className="bg-[#1B263B]/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-[#778DA9]/20">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-[#415A77] rounded-full flex items-center justify-center shadow-md">
                {isLogin ? <LogIn className="text-[#E0E1DD]" size={24} /> : <UserPlus className="text-[#E0E1DD]" size={24} />}
              </div>
            </div>
            <h2 className="text-3xl font-display font-bold text-[#E0E1DD] mb-2">
              {isLogin ? 'Login to GyaanSagar' : 'Create Account'}
            </h2>
            <p className="text-[#778DA9] font-body">
              {isLogin ? 'Welcome back!' : 'Join the learning community'}
            </p>
          </motion.div>

          {/* Tab Toggle */}
          <motion.div variants={itemVariants} className="flex mb-6 bg-[#0D1B2A] rounded-xl p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                isLogin 
                  ? 'bg-[#415A77] text-[#E0E1DD] shadow-md' 
                  : 'text-[#778DA9] hover:text-[#E0E1DD]'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                !isLogin 
                  ? 'bg-[#415A77] text-[#E0E1DD] shadow-md' 
                  : 'text-[#778DA9] hover:text-[#E0E1DD]'
              }`}
            >
              Sign Up
            </button>
          </motion.div>

          {/* Form */}
          <motion.div variants={itemVariants}>
            {/* Email Input */}
            <div className="mb-4">
              <label className="block text-[#E0E1DD] font-semibold mb-2 font-body">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter your email"
                className={`w-full p-4 rounded-xl bg-[#E0E1DD] text-[#1B263B] font-body
                           border-2 transition-all duration-300 focus:outline-none
                           ${errors.email 
                             ? 'border-red-400 focus:border-red-500' 
                             : 'border-[#778DA9] focus:border-[#415A77] hover:border-[#415A77]'
                           }`}
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-2">{errors.email}</p>
              )}
            </div>

            {/* Password Input */}
            <div className="mb-4">
              <label className="block text-[#E0E1DD] font-semibold mb-2 font-body">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Enter your password"
                  className={`w-full p-4 pr-12 rounded-xl bg-[#E0E1DD] text-[#1B263B] font-body
                             border-2 transition-all duration-300 focus:outline-none
                             ${errors.password 
                               ? 'border-red-400 focus:border-red-500' 
                               : 'border-[#778DA9] focus:border-[#415A77] hover:border-[#415A77]'
                             }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#1B263B] hover:text-[#415A77] transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-sm mt-2">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Input (Sign Up only) */}
            {!isLogin && (
              <div className="mb-6">
                <label className="block text-[#E0E1DD] font-semibold mb-2 font-body">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    placeholder="Confirm your password"
                    className={`w-full p-4 pr-12 rounded-xl bg-[#E0E1DD] text-[#1B263B] font-body
                               border-2 transition-all duration-300 focus:outline-none
                               ${errors.confirmPassword 
                                 ? 'border-red-400 focus:border-red-500' 
                                 : 'border-[#778DA9] focus:border-[#415A77] hover:border-[#415A77]'
                               }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#1B263B] hover:text-[#415A77] transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-400 text-sm mt-2">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-[#415A77] text-[#E0E1DD] py-4 rounded-xl text-lg font-semibold font-body
                         hover:bg-[#778DA9] hover:text-[#1B263B] transition-all duration-300 
                         shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
            >
              {isLogin ? 'Login' : 'Create Account'}
            </button>
          </motion.div>

          {/* User Info Preview */}
          <motion.div variants={itemVariants} className="mt-6 p-4 bg-[#0D1B2A] rounded-xl">
            <p className="text-[#778DA9] text-sm font-body mb-2">Ready to join as:</p>
            <p className="text-[#E0E1DD] font-semibold">@{userData.username}</p>
            <p className="text-[#778DA9] text-sm">{userData.schoolName} • {userData.class}</p>
            <p className="text-[#778DA9] text-sm">{userData.subjects.join(', ')}</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;