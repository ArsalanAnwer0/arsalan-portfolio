import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Personality = "professional" | "fun";

const animeList = [
  { name: "Death Note", url: "https://myanimelist.net/anime/1535/Death_Note" },
  { name: "AOT", url: "https://myanimelist.net/anime/16498/Shingeki_no_Kyojin" },
  {
    name: "Code Geass",
    url: "https://myanimelist.net/anime/1575/Code_Geass__Hangyaku_no_Lelouch",
  },
  {
    name: "Assassination Classroom",
    url: "https://myanimelist.net/anime/24833/Ansatsu_Kyoushitsu",
  },
];

const gamesList = [
  { name: "FIFA", url: "https://www.ea.com/games/ea-sports-fc" },
  { name: "Battlefield", url: "https://www.ea.com/games/battlefield" },
  { name: "Call of Duty", url: "https://www.callofduty.com/" },
  { name: "Marvel Rivals", url: "https://www.marvelrivals.com/" },
];

const personalityVariants = {
  enter: {
    opacity: 1,
    transition: { duration: 0.7, ease: "easeInOut" },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.4, ease: "easeInOut" },
  },
};

const getTimeBasedGreeting = () => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return "Good morning, welcome.";
  } else if (hour >= 12 && hour < 18) {
    return "Good afternoon, welcome.";
  } else {
    return "Good evening, welcome.";
  }
};

const HomePage = () => {
  const [greeting, setGreeting] = useState("");
  const [personality, setPersonality] = useState<Personality>("professional");
  const [hasSeenFunSide, setHasSeenFunSide] = useState(false);

  useEffect(() => {
    const greetingTimer = window.setTimeout(() => {
      setGreeting(getTimeBasedGreeting());
    }, 0);

    const handleMouseMove = (e: MouseEvent) => {
      const windowWidth = window.innerWidth;
      const leftTrigger = windowWidth * 0.1;
      const rightTrigger = windowWidth * 0.9;

      if (e.clientX < leftTrigger) {
        setPersonality("professional");
      } else if (e.clientX > rightTrigger) {
        setPersonality("fun");
        setHasSeenFunSide(true);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setPersonality("professional");
      } else if (e.key === "ArrowRight") {
        setPersonality("fun");
        setHasSeenFunSide(true);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(greetingTimer);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <main
      className="min-h-screen p-8 md:p-12 lg:p-16 flex items-center justify-center relative overflow-hidden transition-colors duration-700"
      style={{
        fontFamily:
          "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
        backgroundColor: personality === "professional" ? "white" : "#FF5722",
        color: "black",
      }}
    >
      {/* Edge gradient hints */}
      {personality === "professional" && (
        <div
          className="fixed top-0 right-0 h-full w-32 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, rgba(255, 87, 34, 0.6), rgba(255, 87, 34, 0.4), rgba(255, 87, 34, 0.2), rgba(255, 87, 34, 0.08), transparent)",
          }}
        />
      )}
      {/* Text hint pointing to the fun side (desktop only, hidden once visited) */}
      <AnimatePresence>
        {personality === "professional" && !hasSeenFunSide && (
          <motion.div
            key="side-hint"
            aria-hidden="true"
            className="side-hint fixed top-1/2 right-5 -translate-y-1/2 z-20 pointer-events-none flex-col items-center gap-3 text-sm tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6, transition: { delay: 1.5, duration: 0.8 } }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            <span style={{ writingMode: "vertical-rl" }}>there&apos;s another side of me</span>
            <motion.span
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
      {personality === "fun" && (
        <div
          className="fixed top-0 left-0 h-full w-32 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.08), transparent)",
          }}
        />
      )}

      <div className="max-w-7xl w-full relative z-10 flex items-center gap-8 lg:gap-12">
        {/* Left: text content */}
        <div className="flex-1 min-w-0 lg:-ml-16">
          <AnimatePresence mode="wait">
            {personality === "professional" ? (
              <motion.div
                key="professional"
                variants={personalityVariants}
                initial="exit"
                animate="enter"
                exit="exit"
                className="mb-20"
              >
                <p className="text-sm md:text-base mb-8 tracking-wide opacity-50">{greeting}</p>

                <div className="max-w-4xl space-y-7 text-xl md:text-2xl lg:text-3xl leading-relaxed font-light">
                  <p>
                    I&apos;m a computer science student at{" "}
                    <a
                      href="https://www.stcloudstate.edu/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-50 transition-opacity"
                    >
                      St. Cloud State University↗
                    </a>
                    , and I love building software end to end. I usually work with React on the
                    frontend and Python or Java on the backend, and I enjoy designing the databases
                    that tie it all together.
                  </p>
                  <p>
                    I&apos;m just as interested in what happens after the code is written. I spend a
                    lot of my time on how software gets deployed, how it stays healthy in
                    production, and how quickly it recovers when something breaks.
                  </p>
                  <p>
                    During my undergrad at SCSU, I worked as a research intern with{" "}
                    <a
                      href="https://github.com/3C-SCSU/Avatar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-50 transition-opacity"
                    >
                      Avatar BCI↗
                    </a>
                    , an open source brain computer interface project, where I used OpenCV to
                    recognize the items a person needs to complete a task.
                  </p>
                  <p>
                    You can find more of my work on{" "}
                    <a
                      href="https://github.com/ArsalanAnwer0"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-50 transition-opacity"
                    >
                      GitHub↗
                    </a>
                    , or connect with me on{" "}
                    <a
                      href="https://www.linkedin.com/in/arsalan-anwer-cloud/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-50 transition-opacity"
                    >
                      LinkedIn↗
                    </a>
                    .
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="fun"
                variants={personalityVariants}
                initial="exit"
                animate="enter"
                exit="exit"
                className="mb-20"
              >
                <div className="max-w-3xl space-y-7 text-xl md:text-2xl lg:text-3xl leading-relaxed font-light">
                  <p>
                    When I&apos;m away from my computer, I like to cook and read. Cooking helps me
                    slow down, and I enjoy trying new recipes.
                  </p>
                  <p>
                    Reading is how I relax when I want some quiet. I also love anime. My favorites
                    are{" "}
                    {animeList.map((anime, index) => (
                      <span key={anime.name}>
                        <a
                          href={anime.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:opacity-50 transition-opacity"
                        >
                          {anime.name}↗
                        </a>
                        {index < animeList.length - 1 ? ", " : "."}
                      </span>
                    ))}
                  </p>
                  <p>
                    I can get a little competitive when I play games. A close match with a good team
                    can easily turn into one more round. I usually play{" "}
                    {gamesList.map((game, index) => (
                      <span key={game.name}>
                        <a
                          href={game.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:opacity-50 transition-opacity"
                        >
                          {game.name}↗
                        </a>
                        {index < gamesList.length - 1 ? ", " : "."}
                      </span>
                    ))}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          type="button"
          aria-label={`Switch to the ${personality === "professional" ? "fun" : "professional"} side`}
          onClick={() => {
            setPersonality((current) => (current === "professional" ? "fun" : "professional"));
            setHasSeenFunSide(true);
          }}
          className="personality-toggle fixed bottom-8 right-8 z-50 rounded-full p-4 shadow-lg"
          style={{
            backgroundColor: personality === "professional" ? "#FF5722" : "white",
            color: personality === "professional" ? "white" : "#FF5722",
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span aria-hidden="true">{personality === "professional" ? "🎮" : "💼"}</span>
        </motion.button>
      </div>
    </main>
  );
};

export default HomePage;
