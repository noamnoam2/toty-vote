export const metadata = {
  title: 'קבוצת השנה 2025 - ליגת העל הישראלית',
  description: 'בחר את קבוצת השנה שלך - הצבע עבור 11 השחקנים הטובים ביותר בליגת העל הישראלית',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes',
}

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideInFromRight {
            from {
              opacity: 0;
              transform: translateX(30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes slideInFromLeft {
            from {
              opacity: 0;
              transform: translateX(-30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes scaleIn {
            from {
              opacity: 0;
              transform: scale(0.8);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
          }

          @keyframes glow {
            0%, 100% {
              box-shadow: 0 0 20px rgba(251, 191, 36, 0.4);
            }
            50% {
              box-shadow: 0 0 30px rgba(251, 191, 36, 0.6), 0 0 40px rgba(59, 130, 246, 0.4);
            }
          }

          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          @keyframes shake {
            0%, 100% {
              transform: translateX(0);
            }
            10%, 30%, 50%, 70%, 90% {
              transform: translateX(-5px);
            }
            20%, 40%, 60%, 80% {
              transform: translateX(5px);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0) translateX(0);
            }
            25% {
              transform: translateY(-20px) translateX(10px);
            }
            50% {
              transform: translateY(-10px) translateX(-10px);
            }
            75% {
              transform: translateY(-15px) translateX(5px);
            }
          }

          @keyframes floatSlow {
            0%, 100% {
              transform: translateY(0) translateX(0);
            }
            50% {
              transform: translateY(-30px) translateX(15px);
            }
          }

          @keyframes rotate {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes rotateSlow {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(-360deg);
            }
          }

          @keyframes shimmer {
            0% {
              background-position: -1000px 0;
            }
            100% {
              background-position: 1000px 0;
            }
          }

          @keyframes gradientShift {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          @keyframes textGlow {
            0%, 100% {
              text-shadow: 0 0 20px rgba(251, 191, 36, 0.5), 0 0 30px rgba(59, 130, 246, 0.3);
            }
            50% {
              text-shadow: 0 0 30px rgba(251, 191, 36, 0.8), 0 0 40px rgba(59, 130, 246, 0.5), 0 0 50px rgba(251, 191, 36, 0.3);
            }
          }

          @keyframes borderGlow {
            0%, 100% {
              border-color: rgba(59, 130, 246, 0.3);
              box-shadow: 0 0 20px rgba(59, 130, 246, 0.2);
            }
            50% {
              border-color: rgba(251, 191, 36, 0.6);
              box-shadow: 0 0 30px rgba(251, 191, 36, 0.4), 0 0 40px rgba(59, 130, 246, 0.3);
            }
          }

          @keyframes scalePulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.03);
            }
          }

          @keyframes wave {
            0%, 100% {
              transform: translateY(0) rotate(0deg);
            }
            25% {
              transform: translateY(-10px) rotate(5deg);
            }
            75% {
              transform: translateY(-5px) rotate(-5deg);
            }
          }

          .animate-float {
            animation: float 6s ease-in-out infinite;
          }

          .animate-float-slow {
            animation: floatSlow 8s ease-in-out infinite;
          }

          .animate-rotate {
            animation: rotate 20s linear infinite;
          }

          .animate-rotate-slow {
            animation: rotateSlow 30s linear infinite;
          }

          .animate-shimmer {
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            background-size: 200% 100%;
            animation: shimmer 3s infinite;
          }

          .animate-gradient {
            background-size: 200% 200%;
            animation: gradientShift 5s ease infinite;
          }

          .animate-text-glow {
            animation: textGlow 3s ease-in-out infinite;
          }

          .animate-border-glow {
            animation: borderGlow 3s ease-in-out infinite;
          }

          .animate-scale-pulse {
            animation: scalePulse 3s ease-in-out infinite;
          }

          .animate-wave {
            animation: wave 4s ease-in-out infinite;
          }
        `}} />
      </head>
      <body style={{ 
        margin: 0, 
        padding: 0, 
        overflowX: "hidden",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        touchAction: "manipulation", // Better touch handling
      }}>
        {children}
      </body>
    </html>
  )
}
