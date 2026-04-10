import { motion } from 'motion/react';

interface AnimatedGraphicProps {
  type: 'marketing' | 'team' | 'growth';
  className?: string;
}

export function AnimatedGraphic({ type, className = '' }: AnimatedGraphicProps) {
  if (type === 'marketing') {
    return (
      <div className={`relative w-full h-full ${className}`}>
        {/* Animated Dashboard Graphics */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl overflow-hidden">
          {/* Animated chart bars */}
          <div className="absolute bottom-0 left-0 right-0 h-2/3 flex items-end justify-around gap-2 p-8">
            {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
              <motion.div
                key={i}
                className="flex-1 bg-gradient-to-t from-cyan-500 to-green-500 rounded-t-lg"
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{
                  duration: 1,
                  delay: i * 0.1,
                  repeat: Infinity,
                  repeatDelay: 2,
                  repeatType: 'reverse',
                }}
              />
            ))}
          </div>

          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          {/* Animated lines */}
          <svg className="absolute inset-0 w-full h-full opacity-30">
            <motion.path
              d="M 0 100 Q 100 50 200 100 T 400 100"
              stroke="url(#gradient1)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Glow effects */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-32 h-32 bg-cyan-500 rounded-full blur-3xl opacity-40"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-32 h-32 bg-green-500 rounded-full blur-3xl opacity-40"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        />
      </div>
    );
  }

  if (type === 'team') {
    return (
      <div className={`relative w-full h-full ${className}`}>
        {/* Animated Network Graphics */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl overflow-hidden">
          {/* Connection nodes */}
          {[...Array(8)].map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const radius = 35;
            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);

            return (
              <motion.div
                key={i}
                className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-green-500"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    '0 0 20px rgba(6, 182, 212, 0.5)',
                    '0 0 40px rgba(34, 197, 94, 0.8)',
                    '0 0 20px rgba(6, 182, 212, 0.5)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            );
          })}

          {/* Central hub */}
          <motion.div
            className="absolute left-1/2 top-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-cyan-400"
            style={{ transform: 'translate(-50%, -50%)' }}
            animate={{
              scale: [1, 1.1, 1],
              rotate: 360,
            }}
            transition={{
              scale: { duration: 2, repeat: Infinity },
              rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
            }}
          />

          {/* Connecting lines */}
          <svg className="absolute inset-0 w-full h-full">
            {[...Array(8)].map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const radius = 35;
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);

              return (
                <motion.line
                  key={i}
                  x1="50%"
                  y1="50%"
                  x2={`${x}%`}
                  y2={`${y}%`}
                  stroke="url(#gradient2)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    delay: i * 0.1,
                  }}
                />
              );
            })}
            <defs>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>

          {/* Pulse rings */}
          <motion.div
            className="absolute left-1/2 top-1/2 w-32 h-32 border-2 border-cyan-400 rounded-full"
            style={{ transform: 'translate(-50%, -50%)' }}
            animate={{
              scale: [0.5, 2],
              opacity: [0.8, 0],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>
    );
  }

  // type === 'growth'
  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Animated Growth Graphics */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl overflow-hidden flex items-center justify-center">
        {/* Animated arrow/rocket */}
        <motion.div
          className="relative"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="200" height="200" viewBox="0 0 200 200">
            {/* Rocket body */}
            <motion.path
              d="M 100 50 L 80 150 L 100 140 L 120 150 Z"
              fill="url(#rocketGradient)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            {/* Rocket flames */}
            <motion.ellipse
              cx="100"
              cy="150"
              rx="15"
              ry="25"
              fill="#f97316"
              animate={{
                opacity: [0.7, 1, 0.7],
                ry: [20, 30, 20],
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
            <motion.ellipse
              cx="100"
              cy="155"
              rx="10"
              ry="20"
              fill="#fbbf24"
              animate={{
                opacity: [0.8, 1, 0.8],
                ry: [15, 25, 15],
              }}
              transition={{ duration: 0.4, repeat: Infinity, delay: 0.1 }}
            />

            <defs>
              <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Rising particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-br from-cyan-400 to-green-400 rounded-full"
            style={{
              left: `${30 + Math.random() * 40}%`,
              bottom: '10%',
            }}
            animate={{
              y: [-300, 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + Math.random(),
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Trend line */}
        <svg className="absolute inset-0 w-full h-full opacity-40">
          <motion.path
            d="M 20 150 L 60 120 L 100 80 L 140 60 L 180 30"
            stroke="url(#trendGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
          <defs>
            <linearGradient id="trendGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
