import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

interface UsernamePageProps {
  onNext: () => void;
  onUpdateData: (data: { username: string }) => void;
  username: string;
}

const UsernamePage: React.FC<UsernamePageProps> = ({ onNext, onUpdateData, username }) => {
  const [inputUsername, setInputUsername] = useState(username);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!inputUsername.trim()) {
      setError('Username is required');
      return;
    }
    if (inputUsername.trim().length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(inputUsername.trim())) {
      setError('Username can only contain letters, numbers, and underscores');
      return;
    }

    setError('');
    onUpdateData({ username: inputUsername.trim() });
    onNext();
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
                <User className="text-[#E0E1DD]" size={24} />
              </div>
            </div>
            <h2 className="text-3xl font-display font-bold text-[#E0E1DD] mb-2">
              Choose your Username
            </h2>
            <p className="text-[#778DA9] font-body">
              Pick a unique username for your account
            </p>
          </motion.div>

          {/* Username Input */}
          <motion.div variants={itemVariants} className="mb-6">
            <label className="block text-[#E0E1DD] font-semibold mb-2 font-body">
              Username
            </label>
            <input
              type="text"
              value={inputUsername}
              onChange={(e) => setInputUsername(e.target.value)}
              placeholder="Enter your preferred username"
              className={`w-full p-4 rounded-xl bg-[#E0E1DD] text-[#1B263B] font-body
                         border-2 transition-all duration-300 focus:outline-none
                         ${error 
                           ? 'border-red-400 focus:border-red-500' 
                           : 'border-[#778DA9] focus:border-[#415A77] hover:border-[#415A77]'
                         }`}
            />
            {error && (
              <p className="text-red-400 text-sm mt-2">{error}</p>
            )}
            <p className="text-[#778DA9]/70 text-sm mt-2">
              Only letters, numbers, and underscores allowed
            </p>
          </motion.div>

          {/* Continue Button */}
          <motion.button
            variants={itemVariants}
            onClick={handleSubmit}
            className="w-full bg-[#415A77] text-[#E0E1DD] py-4 rounded-xl text-lg font-semibold font-body
                       hover:bg-[#778DA9] hover:text-[#1B263B] transition-all duration-300 
                       shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Continue
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default UsernamePage;