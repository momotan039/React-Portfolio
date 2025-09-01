import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const skills = [
  { title: "React", faIconClass: "fab fa-react", color: "#61dafb" },
  { title: "Next.js", image: "https://cdn.worldvectorlogo.com/logos/nextjs-2.svg", color: "#000000" },
  { title: "Node.js", faIconClass: "fab fa-node-js", color: "#8cc84b" },
  { title: "Express", image: "https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png", color: "#000000" },
  { title: "MongoDB", image: "https://webassets.mongodb.com/_com_assets/cms/mongodb_logo1-76twgcu2dm.png", color: "#4DB33D" },
  { title: "PHP", faIconClass: "fab fa-php", color: "#777BB4" },
  { title: "WordPress", faIconClass: "fab fa-wordpress", color: "#21759b" },
  { title: "Laravel", faIconClass: "fab fa-laravel", color: "#ff2d20" },
  { title: "Flutter", image: "https://storage.googleapis.com/cms-storage-bucket/0dbfcc7a59cd1cf16282.png", color: "#02569B" },
  { title: "AWS", faIconClass: "fab fa-aws", color: "#FF9900" },
];

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function OrganicSkillBubble({ skill, containerSize }: { skill: any; containerSize: number }) {
  // State for position and animation offsets
  const [position, setPosition] = useState({
    x: randomBetween(0, containerSize),
    y: randomBetween(0, containerSize),
  });
  const [direction, setDirection] = useState({
    dx: randomBetween(-0.5, 0.5),
    dy: randomBetween(-0.5, 0.5),
  });
  const [scaleAnim, setScaleAnim] = useState(randomBetween(0.8, 1.2));

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(({ x, y }) => {
        let newX = x + direction.dx * 0.8;
        let newY = y + direction.dy * 0.8;

        // Bounce within container bounds
        if (newX <= 0 || newX >= containerSize - 80) setDirection((d) => ({ ...d, dx: -d.dx }));
        if (newY <= 0 || newY >= containerSize - 80) setDirection((d) => ({ ...d, dy: -d.dy }));

        return {
          x: Math.min(Math.max(newX, 0), containerSize - 80),
          y: Math.min(Math.max(newY, 0), containerSize - 80),
        };
      });

      // Slight scale pulse
      setScaleAnim(randomBetween(0.9, 1.1));
    }, 40);

    return () => clearInterval(interval);
  }, [direction, containerSize]);

  return (
    <motion.div
      animate={{
        x: position.x,
        y: position.y,
        scale: scaleAnim,
        boxShadow: [
          `0 0 10px 3px ${skill.color}66`,
          `0 0 20px 5px ${skill.color}33`,
          `0 0 5px 2px ${skill.color}88`,
        ],
        filter: [
          `drop-shadow(0 0 5px ${skill.color}cc)`,
          `drop-shadow(0 0 15px ${skill.color}88)`,
          `drop-shadow(0 0 8px ${skill.color}bb)`,
        ],
      }}
      transition={{ duration: .3, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      style={{
        position: "absolute",
        width: 80,
        height: 80,
        borderRadius: "50%",
        background: "rgba(255 255 255 / 0.1)",
        backdropFilter: "blur(8px)",
        border: `2px solid ${skill.color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "default",
        userSelect: "none",
        zIndex: 10,
      }}
      title={skill.title}
    >
      {skill.faIconClass ? (
        <i
          className={skill.faIconClass}
          style={{ fontSize: 40, color: skill.color, filter: "drop-shadow(0 0 4px)" }}
        />
      ) : (
        <img
          src={skill.image}
          alt={skill.title}
          style={{ width: 50, height: 50, borderRadius: 12, objectFit: "contain" }}
        />
      )}
    </motion.div>
  );
}

export default function OrganicSkills() {
  const containerSize = 600;

  return (
    <div
      style={{
        position: "relative",
        width: containerSize,
        height: containerSize,
        margin: "auto",
        borderRadius: 24,
        border: "1px solid rgba(255 255 255 / 0.2)",
        backdropFilter: "blur(12px)",
        background: "rgba(255 255 255 / 0.05)",
        boxShadow: "0 0 40px rgba(0, 255, 255, 0.2)",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {skills.map((skill, i) => (
        <OrganicSkillBubble key={i} skill={skill} containerSize={containerSize} />
      ))}
    </div>
  );
}
