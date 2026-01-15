"use client";

import React, { useMemo, useState, useEffect } from "react";
import { PLAYERS, ALL_PLAYERS } from "../data/players";
import { FORMATIONS, FORMATION_LIST } from "../data/formations";

// ✅ Use Netlify Function as proxy to avoid CORS issues
// Falls back to Next.js API route for local development
const APPS_SCRIPT_URL = typeof window !== "undefined" && window.location.hostname !== "localhost"
  ? "/.netlify/functions/vote"
  : "/api/vote";

function PlayerCard({ player, isSelected, onClick, disabled, isMobile = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        background: "transparent",
        border: isSelected
          ? (isMobile ? "4px solid #fbbf24" : "3px solid #fbbf24")
          : disabled
          ? "2px solid rgba(255,255,255,0.1)"
          : "2px solid rgba(59, 130, 246, 0.4)",
        borderRadius: isMobile ? 16 : 14,
        overflow: "hidden",
        boxShadow: isSelected
          ? "0 12px 32px rgba(251, 191, 36, 0.5), 0 0 30px rgba(59, 130, 246, 0.3)"
          : "0 6px 20px rgba(0, 0, 0, 0.4)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        padding: 0,
        position: "relative",
        transform: isSelected ? (isMobile ? "scale(1.05)" : "scale(1.08)") : "scale(1)",
        width: "100%",
        aspectRatio: "3/4",
        minHeight: isMobile ? "140px" : "auto",
        touchAction: "manipulation", // Better touch handling
        WebkitTapHighlightColor: "transparent", // Remove tap highlight on mobile
        animation: isSelected 
          ? "bounce 0.6s ease-in-out, glow 2s ease-in-out infinite" 
          : "none",
      }}
                  onMouseEnter={(e) => {
                    if (!disabled && !isSelected) {
                      e.currentTarget.style.borderColor = "#3b82f6";
                      e.currentTarget.style.transform = "scale(1.05) rotate(2deg)";
                      e.currentTarget.style.boxShadow = "0 10px 28px rgba(59, 130, 246, 0.4), 0 0 20px rgba(59, 130, 246, 0.2)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!disabled && !isSelected) {
                      e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.4)";
                      e.currentTarget.style.transform = "scale(1) rotate(0deg)";
                      e.currentTarget.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.4)";
                    }
                  }}
      title={player?.name || ""}
    >
      {player?.img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={player.img}
          alt={player.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
          draggable={false}
          onError={(e) => {
            console.error("Failed to load image:", player.img);
            e.target.style.display = "none";
          }}
        />
      ) : (
        <div style={{ width: "100%", height: "100%", color: "#bbb", fontSize: 12, padding: 8, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" }}>
          No Image
        </div>
      )}
      {player?.category && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "linear-gradient(to top, rgba(10, 22, 40, 0.95), rgba(10, 22, 40, 0.7), transparent)",
            color: "white",
            fontSize: isMobile ? 14 : 13,
            padding: isMobile ? "12px 8px 8px" : "10px 6px 6px",
            textAlign: "center",
            fontWeight: 800,
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.8)",
            borderTop: isSelected ? (isMobile ? "3px solid rgba(251, 191, 36, 0.5)" : "2px solid rgba(251, 191, 36, 0.5)") : "none",
            lineHeight: 1.2,
          }}
        >
          {player.name}
        </div>
      )}
      {isSelected && (
        <div
          className="animate-pulse"
          style={{
            position: "absolute",
            top: isMobile ? 10 : 8,
            right: isMobile ? 10 : 8,
            width: isMobile ? 40 : 36,
            height: isMobile ? 40 : 36,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
            color: "#0a1628",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: isMobile ? 20 : 18,
            fontWeight: 900,
            boxShadow: "0 4px 12px rgba(251, 191, 36, 0.6)",
            animation: "pulse 2s ease-in-out infinite",
            fontWeight: 900,
            fontSize: 22,
            boxShadow: "0 6px 20px rgba(251, 191, 36, 0.6), 0 0 20px rgba(59, 130, 246, 0.4)",
            border: "2px solid rgba(59, 130, 246, 0.5)",
            animation: "pulse 2s ease-in-out infinite",
            zIndex: 10,
          }}
        >
          ✓
        </div>
      )}
    </button>
  );
}

function getValidationMessage(counts, formation) {
  if (!formation) return "בחר מערך תחילה";

  const { GK, DEF, MID, ATT, TOTAL } = counts;
  const limits = FORMATIONS[formation].limits;
  const TOTAL_NEEDED = 11;

  // בדיקות לפי המערך
  if (GK !== limits.GK) {
    return `חייב לבחור בדיוק ${limits.GK} שוער`;
  }
  if (DEF !== limits.DEF) {
    return `חייב לבחור בדיוק ${limits.DEF} שחקני הגנה`;
  }
  if (MID !== limits.MID) {
    return `חייב לבחור בדיוק ${limits.MID} שחקני קישור`;
  }
  if (ATT !== limits.ATT) {
    return `חייב לבחור בדיוק ${limits.ATT} שחקני התקפה`;
  }
  if (TOTAL !== TOTAL_NEEDED) {
    return `חייב לבחור בדיוק ${TOTAL_NEEDED} שחקנים. נבחרו ${TOTAL}`;
  }

  return null;
}

export default function Page() {
  const [selectedFormation, setSelectedFormation] = useState(null);
  const [selectedPlayerIds, setSelectedPlayerIds] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);

  // Check if user has already voted
  useEffect(() => {
    const voted = localStorage.getItem("toty_voted_2025");
    if (voted === "true") {
      setHasVoted(true);
      setStatus({ type: "error", msg: "⚠️ כבר הצבעת! כל משתמש יכול להצביע פעם אחת בלבד." });
    }
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      // Consider mobile for screens smaller than 768px
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Mobile-optimized grid columns
  const getGridColumns = (baseMin, baseMax) => {
    if (isMobile) {
      // On mobile: 2-3 columns for better visibility
      return "repeat(auto-fill, minmax(clamp(120px, 35vw, 160px), 1fr))";
    }
    return `repeat(auto-fill, minmax(clamp(${baseMin}, 25vw, ${baseMax}), 1fr))`;
  };

  const playerById = useMemo(() => {
    const m = new Map();
    for (const p of ALL_PLAYERS) m.set(p.id, p);
    return m;
  }, []);

  const selectedPlayers = useMemo(() => {
    return selectedPlayerIds.map((id) => playerById.get(id)).filter(Boolean);
  }, [selectedPlayerIds, playerById]);

  const counts = useMemo(() => {
    const cats = { GK: 0, DEF: 0, MID: 0, ATT: 0 };
    for (const id of selectedPlayerIds) {
      const player = playerById.get(id);
      if (player && player.category) {
        cats[player.category]++;
      }
    }
    return {
      ...cats,
      TOTAL: selectedPlayerIds.length,
    };
  }, [selectedPlayerIds, playerById]);

  const formationLimits = useMemo(() => {
    return selectedFormation ? FORMATIONS[selectedFormation].limits : null;
  }, [selectedFormation]);

  const validationMessage = useMemo(() => {
    return getValidationMessage(counts, selectedFormation);
  }, [counts, selectedFormation]);

  const canAddPlayer = (player) => {
    if (!selectedFormation || !formationLimits) return false;
    if (selectedPlayerIds.includes(player.id)) return false;
    if (counts.TOTAL >= 11) return false;

    const category = player.category;
    const currentCount = counts[category] || 0;
    const limit = formationLimits[category];

    // בדיקה לפי המערך שנבחר
    if (currentCount >= limit) return false;

    return true;
  };

  function togglePlayer(playerId) {
    if (hasVoted) {
      setStatus({ type: "error", msg: "⚠️ כבר הצבעת! לא ניתן לשנות את הבחירות." });
      return;
    }
    
    if (!selectedFormation) {
      setStatus({ type: "error", msg: "בחר מערך תחילה" });
      return;
    }

    setSelectedPlayerIds((prev) => {
      if (prev.includes(playerId)) {
        // הסר
        return prev.filter((id) => id !== playerId);
      } else {
        // הוסף
        const player = playerById.get(playerId);
        if (!player || !canAddPlayer(player)) return prev;
        return [...prev, playerId];
      }
    });
    setStatus(null);
  }

  function handleFormationChange(formation) {
    if (hasVoted) {
      setStatus({ type: "error", msg: "⚠️ כבר הצבעת! לא ניתן לשנות את המערך." });
      return;
    }
    setSelectedFormation(formation);
    setSelectedPlayerIds([]);
    setStatus(null);
  }

  async function submitVote() {
    setStatus(null);

    // Check if user has already voted
    if (hasVoted || localStorage.getItem("toty_voted_2025") === "true") {
      setStatus({ type: "error", msg: "⚠️ כבר הצבעת! כל משתמש יכול להצביע פעם אחת בלבד." });
      return;
    }

    if (!selectedFormation) {
      setStatus({ type: "error", msg: "בחר מערך תחילה" });
      return;
    }

    if (counts.TOTAL !== 11) {
      setStatus({
        type: "error",
        msg: `חייב לבחור בדיוק 11 שחקנים. נבחרו ${counts.TOTAL}`,
      });
      return;
    }

    if (validationMessage) {
      setStatus({ type: "error", msg: validationMessage });
      return;
    }

    setIsSubmitting(true);
    try {
      // Create picks object mapping positions to playerIds
      // Map selected players to positions based on their category and selection order
      const picks = {};
      const categoryCounters = { GK: 0, DEF: 0, MID: 0, ATT: 0 };
      
      // Debug: Log selected players
      console.log("Selected Player IDs:", selectedPlayerIds);
      console.log("Total selected:", selectedPlayerIds.length);
      
      selectedPlayerIds.forEach((playerId) => {
        const player = playerById.get(playerId);
        if (player && player.category) {
          const category = player.category;
          const index = categoryCounters[category]++;
          // Create position key like "GK1", "DEF1", "MID1", etc.
          picks[`${category}${index + 1}`] = playerId;
        } else {
          console.warn("Player not found or missing category:", playerId, player);
        }
      });

      console.log("Picks object:", picks);
      console.log("Picks count:", Object.keys(picks).length);

      const payload = {
        formation: selectedFormation,
        picks: picks,
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
      };

      console.log("Payload being sent:", payload);

      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        // Check if error is due to duplicate vote
        if (data.error && (data.error.includes("already voted") || data.error.includes("duplicate"))) {
          localStorage.setItem("toty_voted_2025", "true");
          setHasVoted(true);
          throw new Error("כבר הצבעת! כל משתמש יכול להצביע פעם אחת בלבד.");
        }
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      // Mark as voted in localStorage
      localStorage.setItem("toty_voted_2025", "true");
      setHasVoted(true);
      setStatus({ type: "ok", msg: "✅ ההצבעה נשלחה בהצלחה! תודה על ההשתתפות." });
    } catch (e) {
      setStatus({ type: "error", msg: `❌ שגיאה בשליחת ההצבעה: ${String(e.message || e)}` });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a1628 0%, #1a2a4a 50%, #0f1b2e 100%)",
        color: "white",
        padding: "clamp(12px, 3vw, 20px) 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* רקע דקורטיבי עם אנימציות */}
      <div
        className="animate-float-slow"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "400px",
          background: "radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.15), transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        className="animate-float"
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(234, 179, 8, 0.1), transparent 70%)",
          pointerEvents: "none",
        }}
      />
      {/* אלמנטים דקורטיביים נוספים */}
      <div
        className="animate-rotate-slow"
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "200px",
          height: "200px",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.08), transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />
      <div
        className="animate-rotate"
        style={{
          position: "absolute",
          bottom: "15%",
          left: "10%",
          width: "150px",
          height: "150px",
          background: "radial-gradient(circle, rgba(251, 191, 36, 0.08), transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
          filter: "blur(30px)",
        }}
      />

      <div style={{ 
        maxWidth: 1400, 
        margin: "0 auto", 
        padding: isMobile ? "0 clamp(8px, 3vw, 16px)" : "0 clamp(12px, 4vw, 20px)", 
        position: "relative", 
        zIndex: 1,
        width: "100%",
        boxSizing: "border-box",
      }}>
        {/* הודעה אם כבר הצביע */}
        {hasVoted && (
          <div
            style={{
              marginBottom: "clamp(20px, 5vw, 30px)",
              padding: "clamp(20px, 5vw, 30px)",
              borderRadius: "clamp(16px, 4vw, 20px)",
              border: "3px solid rgba(251, 191, 36, 0.6)",
              background: "linear-gradient(135deg, rgba(251, 191, 36, 0.25), rgba(234, 179, 8, 0.2))",
              textAlign: "center",
              animation: "fadeIn 0.6s ease-out",
            }}
          >
            <div
              style={{
                fontSize: "clamp(24px, 6vw, 32px)",
                fontWeight: 900,
                color: "#fbbf24",
                marginBottom: "clamp(8px, 2vw, 12px)",
                textShadow: "0 0 20px rgba(251, 191, 36, 0.5)",
              }}
            >
              ✓ כבר הצבעת!
            </div>
            <div
              style={{
                fontSize: "clamp(16px, 4vw, 20px)",
                color: "rgba(255, 255, 255, 0.9)",
                lineHeight: 1.6,
              }}
            >
              תודה על ההשתתפות! כל משתמש יכול להצביע פעם אחת בלבד.
            </div>
          </div>
        )}

        {/* כותרת ראשית */}
        <div
          className="animate-fade-in animate-border-glow animate-scale-pulse"
          style={{
            textAlign: "center",
            marginBottom: "clamp(24px, 5vw, 40px)",
            padding: "clamp(24px, 5vw, 40px) clamp(16px, 4vw, 20px)",
            background: "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(234, 179, 8, 0.15))",
            borderRadius: "clamp(16px, 4vw, 24px)",
            border: "2px solid rgba(234, 179, 8, 0.3)",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3), 0 0 40px rgba(59, 130, 246, 0.2)",
            animation: "fadeIn 0.8s ease-out, borderGlow 4s ease-in-out infinite, scalePulse 5s ease-in-out infinite",
          }}
        >
          <div
            className="animate-text-glow animate-gradient"
            style={{
              fontSize: "clamp(28px, 8vw, 48px)",
              fontWeight: 900,
              letterSpacing: "clamp(1px, 0.5vw, 2px)",
              marginBottom: "clamp(8px, 2vw, 12px)",
              background: "linear-gradient(135deg, #3b82f6, #fbbf24, #f59e0b, #3b82f6)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
              animation: "fadeIn 1s ease-out 0.2s both, gradientShift 5s ease infinite, textGlow 3s ease-in-out infinite",
            }}
          >
            קבוצת השנה 2025
          </div>
          <div
            className="animate-text-glow"
            style={{
              fontSize: "clamp(18px, 5vw, 24px)",
              fontWeight: 700,
              color: "#fbbf24",
              marginBottom: "clamp(12px, 3vw, 16px)",
              textShadow: "0 0 20px rgba(251, 191, 36, 0.5)",
              animation: "textGlow 3s ease-in-out infinite",
            }}
          >
            ליגת העל הישראלית
          </div>
          <div
            style={{
              fontSize: "clamp(14px, 3.5vw, 18px)",
              lineHeight: 1.8,
              opacity: 0.95,
              maxWidth: 800,
              margin: "0 auto",
              color: "rgba(255, 255, 255, 0.9)",
            }}
          >
            בחר את קבוצת השנה שלך! בחר מערך, בחר 11 שחקנים מובילים מהליגה, והצבע עבור הקבוצה הטובה ביותר של עונת 2024/2025.
            {!isMobile && <br />}
            <span style={{ color: "#fbbf24", fontWeight: 700, display: "block", marginTop: "clamp(8px, 2vw, 0px)" }}>
              כל שחקן נבחר בקפידה - אלה הכוכבים שהצטיינו במהלך העונה!
            </span>
          </div>
        </div>

        <header
          className="animate-border-glow animate-scale-pulse"
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? "clamp(12px, 3vw, 16px)" : "clamp(12px, 3vw, 16px)",
            alignItems: isMobile ? "stretch" : "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            marginBottom: isMobile ? "clamp(20px, 5vw, 24px)" : "clamp(16px, 4vw, 24px)",
            padding: isMobile ? "clamp(16px, 4vw, 20px)" : "clamp(16px, 4vw, 20px)",
            background: "rgba(15, 23, 42, 0.6)",
            borderRadius: isMobile ? "clamp(16px, 4vw, 20px)" : "clamp(12px, 3vw, 16px)",
            border: "1px solid rgba(59, 130, 246, 0.3)",
            backdropFilter: "blur(10px)",
            animation: "slideInFromRight 0.6s ease-out, borderGlow 3s ease-in-out infinite, scalePulse 4s ease-in-out infinite",
          }}
        >
          <div style={{ 
            flex: isMobile ? "1 1 100%" : "1 1 200px", 
            minWidth: 0,
            width: isMobile ? "100%" : "auto",
          }}>
            <div
              style={{
                fontSize: isMobile ? "clamp(20px, 6vw, 26px)" : "clamp(18px, 5vw, 24px)",
                fontWeight: 800,
                letterSpacing: 0.5,
                marginBottom: isMobile ? "clamp(8px, 2vw, 10px)" : "clamp(4px, 1vw, 8px)",
                color: "#fbbf24",
                textAlign: isMobile ? "center" : "right",
              }}
            >
              {selectedFormation ? `מערך: ${selectedFormation}` : "בחר מערך"}
            </div>
            <div style={{ 
              opacity: 0.85, 
              fontSize: isMobile ? "clamp(13px, 3.5vw, 16px)" : "clamp(12px, 3vw, 15px)", 
              color: "rgba(255, 255, 255, 0.8)",
              textAlign: isMobile ? "center" : "right",
              lineHeight: 1.5,
            }}>
              {selectedFormation
                ? FORMATIONS[selectedFormation].description
                : "בחר מערך תחילה כדי להתחיל"}
            </div>
          </div>

          <button
            onClick={submitVote}
            disabled={isSubmitting || hasVoted || !selectedFormation || counts.TOTAL !== 11 || validationMessage}
            style={{
              padding: "clamp(14px, 3vw, 16px) clamp(24px, 6vw, 32px)",
              borderRadius: "clamp(12px, 3vw, 14px)",
              border: isSubmitting || hasVoted || !selectedFormation || counts.TOTAL !== 11 || validationMessage
                ? "2px solid rgba(255,255,255,0.2)"
                : "2px solid #fbbf24",
              background:
                isSubmitting || hasVoted || !selectedFormation || counts.TOTAL !== 11 || validationMessage
                  ? "rgba(255,255,255,0.08)"
                  : "linear-gradient(135deg, #fbbf24, #f59e0b)",
              color: isSubmitting || hasVoted || !selectedFormation || counts.TOTAL !== 11 || validationMessage ? "rgba(255,255,255,0.5)" : "#0a1628",
              cursor: isSubmitting || hasVoted || !selectedFormation || counts.TOTAL !== 11 || validationMessage ? "not-allowed" : "pointer",
              fontWeight: 900,
              fontSize: "clamp(14px, 3.5vw, 18px)",
              transition: "all 0.3s ease",
              boxShadow: isSubmitting || hasVoted || !selectedFormation || counts.TOTAL !== 11 || validationMessage
                ? "none"
                : "0 8px 24px rgba(251, 191, 36, 0.4), 0 0 20px rgba(251, 191, 36, 0.2)",
              transform: isSubmitting || hasVoted || !selectedFormation || counts.TOTAL !== 11 || validationMessage ? "scale(1)" : "scale(1.02)",
              width: isMobile ? "100%" : "auto",
              marginTop: isMobile ? "12px" : "0",
              animation: !isSubmitting && !hasVoted && selectedFormation && counts.TOTAL === 11 && !validationMessage
                ? "pulse 2s ease-in-out infinite"
                : "none",
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting && !hasVoted && selectedFormation && counts.TOTAL === 11 && !validationMessage) {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 12px 32px rgba(251, 191, 36, 0.5), 0 0 30px rgba(251, 191, 36, 0.3)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isSubmitting && !hasVoted && selectedFormation && counts.TOTAL === 11 && !validationMessage) {
                e.currentTarget.style.transform = "scale(1.02)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(251, 191, 36, 0.4), 0 0 20px rgba(251, 191, 36, 0.2)";
              }
            }}
          >
            {hasVoted ? "כבר הצבעת ✓" : isSubmitting ? "שולח..." : "שלח הצבעה 🏆"}
          </button>
        </header>

        {/* בחירת מערך */}
        {!selectedFormation && (
          <div style={{ marginBottom: "clamp(24px, 6vw, 40px)" }}>
            <h2
              className="animate-text-glow"
              style={{
                fontSize: "clamp(22px, 6vw, 32px)",
                fontWeight: 900,
                marginBottom: "clamp(16px, 4vw, 24px)",
                textAlign: "center",
                color: "#fbbf24",
                textShadow: "0 0 20px rgba(251, 191, 36, 0.5)",
                animation: "textGlow 3s ease-in-out infinite",
              }}
            >
              בחר את המערך שלך
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile 
                  ? "repeat(2, 1fr)" 
                  : "repeat(auto-fill, minmax(clamp(150px, 40vw, 220px), 1fr))",
                gap: isMobile ? "clamp(12px, 3vw, 16px)" : "clamp(12px, 3vw, 20px)",
                padding: isMobile ? "0 clamp(8px, 2vw, 12px)" : "0",
              }}
            >
              {FORMATION_LIST.map((formation, index) => (
                <button
                  key={formation}
                  onClick={() => handleFormationChange(formation)}
                  disabled={hasVoted}
                  className="animate-float animate-scale-pulse"
                  style={{
                    padding: isMobile ? "clamp(20px, 5vw, 28px) clamp(12px, 3vw, 16px)" : "clamp(16px, 4vw, 24px)",
                    borderRadius: isMobile ? "clamp(16px, 4vw, 20px)" : "clamp(14px, 3vw, 18px)",
                    border: "2px solid rgba(59, 130, 246, 0.4)",
                    background: hasVoted ? "rgba(255,255,255,0.05)" : "linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(15, 23, 42, 0.8))",
                    color: hasVoted ? "rgba(255,255,255,0.4)" : "white",
                    cursor: hasVoted ? "not-allowed" : "pointer",
                    opacity: hasVoted ? 0.5 : 1,
                    transition: "all 0.3s ease",
                    textAlign: "center",
                    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
                    minHeight: isMobile ? "120px" : "auto",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    touchAction: "manipulation",
                    WebkitTapHighlightColor: "transparent",
                    animation: `scaleIn 0.5s ease-out ${index * 0.1}s both, float 8s ease-in-out infinite ${index * 0.2}s, scalePulse 4s ease-in-out infinite ${index * 0.3}s`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(234, 179, 8, 0.2))";
                    e.currentTarget.style.borderColor = "#fbbf24";
                    e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 12px 32px rgba(251, 191, 36, 0.4), 0 0 30px rgba(59, 130, 246, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(15, 23, 42, 0.8))";
                    e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.4)";
                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.3)";
                  }}
                >
                  <div
                    className="animate-gradient"
                    style={{
                      fontSize: isMobile ? "clamp(24px, 7vw, 36px)" : "clamp(20px, 5vw, 32px)",
                      fontWeight: 900,
                      marginBottom: isMobile ? "clamp(10px, 2.5vw, 14px)" : "clamp(8px, 2vw, 12px)",
                      background: "linear-gradient(135deg, #3b82f6, #fbbf24, #3b82f6)",
                      backgroundSize: "200% 200%",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      animation: "gradientShift 4s ease infinite",
                    }}
                  >
                    {formation}
                  </div>
                  <div style={{ 
                    fontSize: isMobile ? "clamp(13px, 3.5vw, 15px)" : "clamp(12px, 3vw, 14px)", 
                    opacity: 0.9, 
                    lineHeight: isMobile ? 1.5 : 1.6,
                    padding: isMobile ? "0 4px" : "0",
                  }}>
                    {FORMATIONS[formation].description}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* סטטוס */}
        {selectedFormation && formationLimits && (
          <div
            className="animate-scale-pulse"
            style={{
              display: "flex",
              gap: isMobile ? "clamp(8px, 2vw, 10px)" : "clamp(8px, 2vw, 12px)",
              marginBottom: isMobile ? "clamp(20px, 5vw, 24px)" : "clamp(16px, 4vw, 24px)",
              flexWrap: "wrap",
              alignItems: "center",
              padding: isMobile ? "clamp(12px, 3vw, 16px)" : "clamp(12px, 3vw, 20px)",
              background: "rgba(15, 23, 42, 0.6)",
              borderRadius: isMobile ? "clamp(14px, 3vw, 18px)" : "clamp(12px, 3vw, 16px)",
              border: "1px solid rgba(59, 130, 246, 0.3)",
              backdropFilter: "blur(10px)",
              animation: "slideInFromLeft 0.6s ease-out, scalePulse 4s ease-in-out infinite",
            }}
          >
            <button
              onClick={() => handleFormationChange(null)}
              disabled={hasVoted}
              style={{
                padding: "clamp(8px, 2vw, 10px) clamp(12px, 3vw, 16px)",
                borderRadius: "clamp(8px, 2vw, 10px)",
                border: "1px solid rgba(59, 130, 246, 0.4)",
                background: hasVoted ? "rgba(255,255,255,0.05)" : "rgba(59, 130, 246, 0.1)",
                color: hasVoted ? "rgba(255,255,255,0.4)" : "#93c5fd",
                cursor: hasVoted ? "not-allowed" : "pointer",
                fontSize: "clamp(12px, 3vw, 14px)",
                fontWeight: 700,
                transition: "all 0.2s ease",
                width: isMobile ? "100%" : "auto",
                opacity: hasVoted ? 0.5 : 1,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(59, 130, 246, 0.2)";
                e.currentTarget.style.borderColor = "#3b82f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(59, 130, 246, 0.1)";
                e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.4)";
              }}
            >
              ← שנה מערך
            </button>
            <div
              style={{
                padding: "clamp(10px, 2.5vw, 12px) clamp(14px, 3.5vw, 18px)",
                borderRadius: "clamp(10px, 2.5vw, 12px)",
                background: counts.GK === formationLimits.GK
                  ? "linear-gradient(135deg, rgba(251, 191, 36, 0.3), rgba(234, 179, 8, 0.2))"
                  : "rgba(255,255,255,0.08)",
                border: counts.GK === formationLimits.GK ? "1px solid #fbbf24" : "1px solid rgba(255,255,255,0.1)",
                fontSize: "clamp(13px, 3.5vw, 15px)",
                fontWeight: 700,
                color: counts.GK === formationLimits.GK ? "#fbbf24" : "rgba(255,255,255,0.8)",
                boxShadow: counts.GK === formationLimits.GK ? "0 4px 12px rgba(251, 191, 36, 0.3)" : "none",
                flex: isMobile ? "1 1 calc(50% - 6px)" : "0 0 auto",
                transition: "all 0.3s ease",
                animation: counts.GK === formationLimits.GK ? "bounce 0.6s ease-in-out" : "none",
              }}
            >
              <strong>GK:</strong> {counts.GK}/{formationLimits.GK}
            </div>
            <div
              style={{
                padding: "clamp(10px, 2.5vw, 12px) clamp(14px, 3.5vw, 18px)",
                borderRadius: "clamp(10px, 2.5vw, 12px)",
                background: counts.DEF === formationLimits.DEF
                  ? "linear-gradient(135deg, rgba(251, 191, 36, 0.3), rgba(234, 179, 8, 0.2))"
                  : "rgba(255,255,255,0.08)",
                border: counts.DEF === formationLimits.DEF ? "1px solid #fbbf24" : "1px solid rgba(255,255,255,0.1)",
                fontSize: "clamp(13px, 3.5vw, 15px)",
                fontWeight: 700,
                color: counts.DEF === formationLimits.DEF ? "#fbbf24" : "rgba(255,255,255,0.8)",
                boxShadow: counts.DEF === formationLimits.DEF ? "0 4px 12px rgba(251, 191, 36, 0.3)" : "none",
                flex: isMobile ? "1 1 calc(50% - 6px)" : "0 0 auto",
                transition: "all 0.3s ease",
                animation: counts.DEF === formationLimits.DEF ? "bounce 0.6s ease-in-out" : "none",
              }}
            >
              <strong>DEF:</strong> {counts.DEF}/{formationLimits.DEF}
            </div>
            <div
              style={{
                padding: "clamp(10px, 2.5vw, 12px) clamp(14px, 3.5vw, 18px)",
                borderRadius: "clamp(10px, 2.5vw, 12px)",
                background: counts.MID === formationLimits.MID
                  ? "linear-gradient(135deg, rgba(251, 191, 36, 0.3), rgba(234, 179, 8, 0.2))"
                  : "rgba(255,255,255,0.08)",
                border: counts.MID === formationLimits.MID ? "1px solid #fbbf24" : "1px solid rgba(255,255,255,0.1)",
                fontSize: "clamp(13px, 3.5vw, 15px)",
                fontWeight: 700,
                color: counts.MID === formationLimits.MID ? "#fbbf24" : "rgba(255,255,255,0.8)",
                boxShadow: counts.MID === formationLimits.MID ? "0 4px 12px rgba(251, 191, 36, 0.3)" : "none",
                flex: isMobile ? "1 1 calc(50% - 6px)" : "0 0 auto",
                transition: "all 0.3s ease",
                animation: counts.MID === formationLimits.MID ? "bounce 0.6s ease-in-out" : "none",
              }}
            >
              <strong>MID:</strong> {counts.MID}/{formationLimits.MID}
            </div>
            <div
              style={{
                padding: "clamp(10px, 2.5vw, 12px) clamp(14px, 3.5vw, 18px)",
                borderRadius: "clamp(10px, 2.5vw, 12px)",
                background: counts.ATT === formationLimits.ATT
                  ? "linear-gradient(135deg, rgba(251, 191, 36, 0.3), rgba(234, 179, 8, 0.2))"
                  : "rgba(255,255,255,0.08)",
                border: counts.ATT === formationLimits.ATT ? "1px solid #fbbf24" : "1px solid rgba(255,255,255,0.1)",
                fontSize: "clamp(13px, 3.5vw, 15px)",
                fontWeight: 700,
                color: counts.ATT === formationLimits.ATT ? "#fbbf24" : "rgba(255,255,255,0.8)",
                boxShadow: counts.ATT === formationLimits.ATT ? "0 4px 12px rgba(251, 191, 36, 0.3)" : "none",
                flex: isMobile ? "1 1 calc(50% - 6px)" : "0 0 auto",
                transition: "all 0.3s ease",
                animation: counts.ATT === formationLimits.ATT ? "bounce 0.6s ease-in-out" : "none",
              }}
            >
              <strong>ATT:</strong> {counts.ATT}/{formationLimits.ATT}
            </div>
            <div
              style={{
                padding: "clamp(12px, 3vw, 14px) clamp(16px, 4vw, 20px)",
                borderRadius: "clamp(10px, 2.5vw, 12px)",
                background: counts.TOTAL === 11
                  ? "linear-gradient(135deg, #fbbf24, #f59e0b)"
                  : "rgba(255,255,255,0.08)",
                border: counts.TOTAL === 11 ? "1px solid #fbbf24" : "1px solid rgba(255,255,255,0.1)",
                fontSize: "clamp(16px, 4vw, 18px)",
                fontWeight: 900,
                color: counts.TOTAL === 11 ? "#0a1628" : "rgba(255,255,255,0.8)",
                boxShadow: counts.TOTAL === 11 ? "0 6px 20px rgba(251, 191, 36, 0.5)" : "none",
                flex: isMobile ? "1 1 100%" : "0 0 auto",
                transition: "all 0.3s ease",
                animation: counts.TOTAL === 11 ? "glow 2s ease-in-out infinite" : "none",
              }}
            >
              <strong>סה"כ:</strong> {counts.TOTAL}/11
            </div>
          </div>
        )}

        {validationMessage && (
          <div
            style={{
              marginBottom: isMobile ? "clamp(16px, 4vw, 20px)" : 20,
              padding: isMobile ? "clamp(16px, 4vw, 20px)" : 20,
              borderRadius: isMobile ? "clamp(14px, 3vw, 18px)" : 16,
              border: "2px solid rgba(239, 68, 68, 0.5)",
              background: "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))",
              color: "#fca5a5",
              fontSize: isMobile ? "clamp(14px, 3.5vw, 16px)" : 16,
              fontWeight: 600,
              boxShadow: "0 8px 24px rgba(239, 68, 68, 0.2)",
              animation: "slideInFromRight 0.5s ease-out, shake 0.5s ease-in-out",
              textAlign: "center",
              lineHeight: 1.6,
            }}
          >
            ⚠️ {validationMessage}
          </div>
        )}

        {status && (
          <div
            style={{
              marginBottom: isMobile ? "clamp(16px, 4vw, 20px)" : 20,
              padding: isMobile ? "clamp(16px, 4vw, 20px)" : 20,
              borderRadius: isMobile ? "clamp(14px, 3vw, 18px)" : 16,
              border: status.type === "ok" ? "2px solid rgba(251, 191, 36, 0.5)" : "2px solid rgba(239, 68, 68, 0.5)",
              background: status.type === "ok"
                ? "linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(234, 179, 8, 0.15))"
                : "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))",
              fontSize: isMobile ? "clamp(14px, 3.5vw, 16px)" : 16,
              fontWeight: 600,
              color: status.type === "ok" ? "#fbbf24" : "#fca5a5",
              boxShadow: status.type === "ok"
                ? "0 8px 24px rgba(251, 191, 36, 0.3)"
                : "0 8px 24px rgba(239, 68, 68, 0.2)",
              textAlign: "center",
              lineHeight: 1.6,
            }}
          >
            {status.msg}
          </div>
        )}

        {/* אזור הבחירות */}
        {selectedPlayers.length > 0 && (
          <div style={{ marginBottom: "clamp(24px, 6vw, 40px)", animation: "fadeIn 0.6s ease-out" }}>
            <h2
              className="animate-text-glow"
              style={{
                fontSize: "clamp(20px, 5.5vw, 28px)",
                fontWeight: 800,
                marginBottom: "clamp(12px, 3vw, 20px)",
                color: "#fbbf24",
                textShadow: "0 0 20px rgba(251, 191, 36, 0.5)",
                animation: "fadeIn 0.6s ease-out, textGlow 3s ease-in-out infinite",
              }}
            >
              הבחירות שלך ({selectedPlayers.length}/11)
            </h2>
            <div
              className="animate-border-glow"
              style={{
                display: "grid",
                gridTemplateColumns: isMobile 
                  ? "repeat(3, 1fr)" 
                  : "repeat(auto-fill, minmax(clamp(100px, 25vw, 140px), 1fr))",
                gap: isMobile ? "clamp(10px, 2.5vw, 14px)" : "clamp(12px, 3vw, 20px)",
                padding: isMobile ? "clamp(12px, 3vw, 16px)" : "clamp(16px, 4vw, 24px)",
                borderRadius: isMobile ? "clamp(14px, 3vw, 18px)" : "clamp(16px, 4vw, 20px)",
                background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(15, 23, 42, 0.8))",
                border: "2px solid rgba(59, 130, 246, 0.3)",
                boxShadow: "0 12px 40px rgba(0, 0, 0, 0.3)",
                animation: "borderGlow 3s ease-in-out infinite",
              }}
            >
              {selectedPlayers.map((player, index) => (
                <div
                  key={player.id}
                  style={{
                    position: "relative",
                    animation: `scaleIn 0.4s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <PlayerCard
                    player={player}
                    isSelected={true}
                    onClick={() => togglePlayer(player.id)}
                    disabled={false}
                    isMobile={isMobile}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* שחקנים לפי קטגוריות */}
        {selectedFormation && formationLimits && Object.entries(PLAYERS).map(([category, players], catIndex) => {
          const categoryCount = counts[category] || 0;
          const limit = formationLimits[category];
          const isFull = categoryCount >= limit;

          return (
            <div
              key={category}
              style={{
                marginBottom: "clamp(24px, 6vw, 40px)",
                animation: `fadeIn 0.6s ease-out ${catIndex * 0.1}s both`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "clamp(12px, 3vw, 20px)",
                  padding: "clamp(12px, 3vw, 16px) clamp(16px, 4vw, 20px)",
                  background: "rgba(15, 23, 42, 0.6)",
                  borderRadius: "clamp(12px, 3vw, 14px)",
                  border: "1px solid rgba(59, 130, 246, 0.3)",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <h2
                  className="animate-gradient"
                  style={{
                    fontSize: "clamp(20px, 5.5vw, 26px)",
                    fontWeight: 900,
                    background: "linear-gradient(135deg, #3b82f6, #fbbf24, #3b82f6)",
                    backgroundSize: "200% 200%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    animation: "gradientShift 4s ease infinite",
                  }}
                >
                  {category === "GK" ? "שוערים" : category === "DEF" ? "הגנה" : category === "MID" ? "קישור" : "התקפה"}
                </h2>
                <div
                  style={{
                    fontSize: "clamp(14px, 3.5vw, 16px)",
                    opacity: isFull ? 1 : 0.8,
                    color: isFull ? "#fbbf24" : "rgba(255,255,255,0.8)",
                    fontWeight: 800,
                    padding: "clamp(6px, 1.5vw, 8px) clamp(12px, 3vw, 16px)",
                    borderRadius: "clamp(8px, 2vw, 10px)",
                    background: isFull
                      ? "linear-gradient(135deg, rgba(251, 191, 36, 0.3), rgba(234, 179, 8, 0.2))"
                      : "rgba(255,255,255,0.08)",
                    border: isFull ? "1px solid #fbbf24" : "1px solid rgba(255,255,255,0.1)",
                    boxShadow: isFull ? "0 4px 12px rgba(251, 191, 36, 0.3)" : "none",
                  }}
                >
                  {categoryCount}/{limit}
                </div>
              </div>
              <div
                className="animate-shimmer"
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile 
                    ? "repeat(3, 1fr)" 
                    : "repeat(auto-fill, minmax(clamp(100px, 25vw, 140px), 1fr))",
                  gap: isMobile ? "clamp(10px, 2.5vw, 14px)" : "clamp(12px, 3vw, 20px)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {players.map((player, playerIndex) => {
                  const isSelected = selectedPlayerIds.includes(player.id);
                  const canAdd = canAddPlayer(player);
                  return (
                    <div
                      key={player.id}
                      style={{
                        animation: `scaleIn 0.4s ease-out ${(catIndex * 0.1 + playerIndex * 0.03)}s both`,
                      }}
                    >
                      <PlayerCard
                        player={player}
                        isSelected={isSelected}
                        onClick={() => togglePlayer(player.id)}
                        disabled={hasVoted || (!canAdd && !isSelected)}
                        isMobile={isMobile}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
