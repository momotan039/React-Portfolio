import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

export interface skillType {
  title: string;
  faIconClass?: string;
  image?: string;
}

export interface skillBoxType {
  term: string;
  skills: skillType[];
}

function SkillBox({ skillsBox }: { skillsBox: skillBoxType }) {
  const controls = useAnimation();

  useEffect(() => {
    async function loop() {
      while (true) {
        await controls.start({ x: "-50%", transition: { duration: 12, ease: "linear" } });
        controls.set({ x: 0 });
      }
    }
    loop();
  }, [controls]);

  const duplicatedSkills = [...skillsBox.skills, ...skillsBox.skills];

  return (
    <div style={{ overflow: "hidden", whiteSpace: "nowrap", padding: "1rem", background: "#111", borderRadius: 12 }}>
      <h2 style={{ color: "#fff", marginBottom: 16, fontFamily: "Poppins, sans-serif" }}>{skillsBox.term}</h2>
      <motion.div
        animate={controls}
        style={{ display: "inline-flex", gap: 40, alignItems: "center" }}
      >
        {duplicatedSkills.map((skill, i) => (
          <motion.div
            key={i}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              minWidth: 100,
              color: "#eee",
              cursor: "pointer",
              userSelect: "none",
              fontFamily: "Poppins, sans-serif"
            }}
            whileHover={{ scale: 1.3, rotate: 10, color: "#0ef" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {skill.faIconClass && <i className={skill.faIconClass} style={{ fontSize: 40, marginBottom: 8 }} />}
            {skill.image && (
              <img
                src={skill.image}
                alt={skill.title}
                style={{ width: 50, height: 50, marginBottom: 8, borderRadius: 8, boxShadow: "0 0 8px #0ef" }}
              />
            )}
            <span style={{ fontWeight: "600", fontSize: 14, textAlign: "center" }}>{skill.title}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default SkillBox;
