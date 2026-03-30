import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface SquareData {
  id: number;
  src: string;
  title: string;
}

const ShuffleHero: React.FC = () => {
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 relative overflow-hidden">
      {/* Animated background blur elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>
      <ShuffleGrid />
    </section>
  );
};

const shuffle = <T,>(array: T[]): T[] => {
  let currentIndex = array.length;
  let randomIndex: number;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

const squareData: SquareData[] = [
  {
    id: 1,
    src: "https://cdn-icons-png.flaticon.com/512/5968/5968282.png",
    title: "React Development"
  },
  {
    id: 2,
    src: "https://cdn-icons-png.flaticon.com/512/6132/6132222.png",
    title: "Node.js"
  },
  {
    id: 3,
    src: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
    title: "Python"
  },
  {
    id: 4,
    src: "https://cdn-icons-png.flaticon.com/512/732/732190.png",
    title: "JavaScript"
  },
  {
    id: 5,
    src: "https://cdn-icons-png.flaticon.com/512/919/919825.png",
    title: "Node.js"
  },
  {
    id: 6,
    src: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
    title: "Figma"
  },
  {
    id: 7,
    src: "https://cdn-icons-png.flaticon.com/512/906/906324.png",
    title: "TypeScript"
  },
  {
    id: 8,
    src: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png",
    title: "Digital Marketing"
  },
  {
    id: 9,
    src: "https://cdn-icons-png.flaticon.com/512/1077/1077114.png",
    title: "Web Development"
  },
  {
    id: 10,
    src: "https://cdn-icons-png.flaticon.com/512/2620/2620658.png",
    title: "App Development"
  },
  {
    id: 11,
    src: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
    title: "UI/UX Design"
  },
  {
    id: 12,
    src: "https://cdn-icons-png.flaticon.com/512/1183/1183672.png",
    title: "SEO Agency"
  },
  {
    id: 13,
    src: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
    title: "PHP Development"
  },
  {
    id: 14,
    src: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png",
    title: "Database"
  },
  {
    id: 15,
    src: "https://cdn-icons-png.flaticon.com/512/1260/1260667.png",
    title: "Cloud Computing"
  },
  {
    id: 16,
    src: "https://cdn-icons-png.flaticon.com/512/888/888859.png",
    title: "DevOps"
  },
];

const generateSquares = (): JSX.Element[] => {
  return shuffle(squareData).map((sq, index) => (
    <motion.div
      key={sq.id}
      layout
      custom={index}
      initial={{ 
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        skewX: 0,
        skewY: 0
      }}
      animate={{ 
        rotateX: [0, 5, -5, 0],
        rotateY: [0, -5, 5, 0],
        rotateZ: [0, 3, -3, 0],
        scale: [1, 1.02, 0.98, 1],
        skewX: [0, 2, -2, 0],
        skewY: [0, -1, 1, 0]
      }}
      transition={{ 
        duration: 4,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }}
      whileHover={{
        scale: 1.1,
        rotateX: 15,
        rotateY: 15,
        rotateZ: 5,
        skewX: 5,
        skewY: 3,
        transition: { duration: 0.3, type: "spring", stiffness: 200 }
      }}
      className="relative w-full h-full group cursor-pointer"
      style={{
        transformStyle: "preserve-3d"
      }}
    >
      {/* Blurred border effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>
      
      {/* Main card with glass morphism */}
      <div className="relative w-full h-full backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 shadow-2xl overflow-hidden transform-gpu transition-all duration-300 group-hover:bg-white/20">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center p-4">
          <div className="w-16 h-16 md:w-20 md:h-20 mb-3 relative">
            <img 
              src={sq.src} 
              alt={sq.title}
              className="w-full h-full object-contain filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </div>
          <h3 className="text-white text-xs md:text-sm font-semibold text-center tracking-wide">
            {sq.title}
          </h3>
        </div>
        
        {/* Animated border glow */}
        <div className="absolute inset-0 rounded-2xl border border-white/30 group-hover:border-white/50 transition-all duration-300"></div>
      </div>
    </motion.div>
  ));
};

const ShuffleGrid: React.FC = () => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [squares, setSquares] = useState<JSX.Element[]>(generateSquares());

  useEffect(() => {
    shuffleSquares();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const shuffleSquares = (): void => {
    setSquares(generateSquares());

    timeoutRef.current = setTimeout(shuffleSquares, 5000);
  };

  return (
    <div className="relative perspective-2000">
      {/* Animated background rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[120%] h-[120%] border border-white/10 rounded-full animate-ping-slow"></div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 grid-rows-2 sm:grid-rows-4 gap-3 sm:gap-4 p-4 w-full max-w-5xl mx-auto relative z-10">
        {squares.map((sq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ 
              duration: 0.6, 
              delay: index * 0.03,
              type: "spring",
              stiffness: 100
            }}
            className="transform-gpu"
            style={{
              transformStyle: "preserve-3d"
            }}
          >
            {sq}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ShuffleHero;