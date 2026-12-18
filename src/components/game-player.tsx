"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  articleBySlug,
  articles,
  championNames,
  championsBySeason,
  type ArchiveArticle,
} from "@/lib/data";
import {
  saveGameResult,
  type Difficulty,
} from "@/lib/progress";

type GameCard = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  icon: string;
};

type Level = {
  name: Difficulty;
  hint: string;
  seconds: number;
  rounds: number;
};

const levels: Level[] = [
  { name: "easy", hint: "Warm-up lap", seconds: 90, rounds: 3 },
  { name: "medium", hint: "Race pace", seconds: 75, rounds: 4 },
  { name: "hard", hint: "Qualifying mode", seconds: 60, rounds: 5 },
  { name: "extreme", hint: "Full send", seconds: 45, rounds: 6 },
];

const photoDrivers = [
  { slug: "michael-schumacher", wiki: "Michael Schumacher" },
  { slug: "lewis-hamilton", wiki: "Lewis Hamilton" },
  { slug: "ayrton-senna", wiki: "Ayrton Senna" },
  { slug: "juan-manuel-fangio", wiki: "Juan Manuel Fangio" },
  { slug: "max-verstappen", wiki: "Max Verstappen" },
  { slug: "alain-prost", wiki: "Alain Prost" },
];

const portraitPalette: Record<
  string,
  { backdrop: string; suit: string; skin: string; hair: string; accent: string }
> = {
  "michael-schumacher": {
    backdrop: "#722327",
    suit: "#f0eee3",
    skin: "#d7a47f",
    hair: "#402c26",
    accent: "#f4d04e",
  },
  "lewis-hamilton": {
    backdrop: "#164c4b",
    suit: "#1daaa2",
    skin: "#986749",
    hair: "#171717",
    accent: "#d4ece5",
  },
  "ayrton-senna": {
    backdrop: "#bd8632",
    suit: "#e5bd31",
    skin: "#d6a17f",
    hair: "#2b211d",
    accent: "#167d4e",
  },
  "juan-manuel-fangio": {
    backdrop: "#30496b",
    suit: "#d9d9cf",
    skin: "#d3a27e",
    hair: "#514336",
    accent: "#9bb6cb",
  },
  "max-verstappen": {
    backdrop: "#c45b2a",
    suit: "#173d72",
    skin: "#e0b08c",
    hair: "#674536",
    accent: "#f1c250",
  },
  "alain-prost": {
    backdrop: "#3d607a",
    suit: "#e4e0d4",
    skin: "#dab08f",
    hair: "#75533a",
    accent: "#de4c38",
  },
};

const teamMarks = [
  { slug: "ferrari", short: "SF", colors: ["#ee262b", "#92121a"] },
  { slug: "mclaren", short: "MCL", colors: ["#ff8700", "#9d3d00"] },
  { slug: "mercedes", short: "AMG", colors: ["#00a19b", "#165b62"] },
  { slug: "red-bull-racing", short: "RB", colors: ["#12377a", "#ce1e2d"] },
  { slug: "williams", short: "W", colors: ["#00a4e4", "#132c83"] },
];

const wikiRaces: Record<Difficulty, { route: string[]; goal: string }> = {
  easy: { route: ["michael-schumacher", "ferrari"], goal: "ferrari" },
  medium: {
    route: ["ayrton-senna", "mclaren", "mclaren-mp4-4"],
    goal: "mclaren-mp4-4",
  },
  hard: {
    route: ["alain-prost", "mclaren", "ayrton-senna", "monaco"],
    goal: "monaco",
  },
  extreme: {
    route: [
      "juan-manuel-fangio",
      "monza",
      "ferrari",
      "ferrari-f2004",
    ],
    goal: "ferrari-f2004",
  },
};

const nameKey = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^a-z]/g, "");

function choicesFor(
  target: ArchiveArticle,
  pool: ArchiveArticle[],
  count: number,
  round: number,
) {
  const distractors = pool.filter((item) => item.slug !== target.slug);
  const selected = [target];
  for (let offset = 0; selected.length < Math.min(count, pool.length); offset += 1) {
    const item = distractors[(round + offset) % distractors.length];
    if (item && !selected.some((choice) => choice.slug === item.slug)) {
      selected.push(item);
    }
  }
  return selected.sort((left, right) =>
    ((left.slug.length + round) % 7) - ((right.slug.length + round) % 7),
  );
}

function DriverPortrait({ slug }: { slug: string }) {
  const colors = portraitPalette[slug] ?? portraitPalette["michael-schumacher"];
  return (
    <svg
      aria-label="Original illustrated driver portrait"
      className="driver-illustration"
      role="img"
      viewBox="0 0 320 210"
    >
      <rect fill={colors.backdrop} height="210" width="320" />
      <path d="M0 166 130 82l67 128H0Z" fill={colors.accent} opacity=".35" />
      <circle cx="266" cy="38" fill={colors.accent} opacity=".55" r="52" />
      <path d="M70 210c8-54 39-77 89-77s81 23 90 77H70Z" fill={colors.suit} />
      <path d="m125 141 35 39 36-39-15-17h-42Z" fill={colors.accent} />
      <path d="M121 55c0-25 16-39 40-39s40 14 40 39v50c0 20-18 35-40 35s-40-15-40-35Z" fill={colors.skin} />
      <path d="M117 69c-6-38 11-59 44-59 32 0 47 20 42 57l-14-19c-17 4-36 3-56-4Z" fill={colors.hair} />
      <path d="M133 79h18m25 0h18" fill="none" stroke="#382f2a" strokeLinecap="round" strokeWidth="4" />
      <path d="M158 82v20l-7 4h15m-18 13c8 5 18 5 26 0" fill="none" stroke="#915e48" strokeLinecap="round" strokeWidth="3" />
      <path d="M114 172h91l19 38H94Z" fill={colors.accent} opacity=".88" />
      <path d="M70 210c11-30 33-48 61-53l29 29 32-29c29 6 50 23 61 53" fill="none" stroke="#f6f3e8" strokeOpacity=".35" strokeWidth="2" />
      <path d="M17 25h34m-34 7h20M270 176h32" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
    </svg>
  );
}

export function GamePlayer({ game }: { game: GameCard }) {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [timeLeft, setTimeLeft] = useState(90);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [completed, setCompleted] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [championInput, setChampionInput] = useState("");
  const [championsFound, setChampionsFound] = useState<string[]>([]);
  const [championAnswerMessage, setChampionAnswerMessage] = useState("");
  const [currentSlug, setCurrentSlug] = useState("");
  const [moves, setMoves] = useState(0);
  const [racePath, setRacePath] = useState<string[]>([]);
  const [photo, setPhoto] = useState<{ slug: string; src: string; page: string } | null>(null);
  const [photoUnavailableSlug, setPhotoUnavailableSlug] = useState<string | null>(null);
  const savedRef = useRef(false);
  const advanceTimeoutRef = useRef<number | null>(null);

  const level = levels.find((item) => item.name === difficulty) ?? levels[0];
  const isQuiz = game.slug === "driver-photo" || game.slug === "team-mark";
  const pool = useMemo(
    () =>
      articles.filter((article) =>
        game.slug === "driver-photo"
          ? photoDrivers.some((driver) => driver.slug === article.slug)
          : game.slug === "team-mark"
            ? article.kind === "team"
            : false,
      ),
    [game.slug],
  );
  const targets = useMemo(() => {
    if (!pool.length) return [];
    return pool.slice(0, Math.min(level.rounds, pool.length));
  }, [level.rounds, pool]);
  const quizTarget = targets[round];
  const currentPhoto = photo?.slug === quizTarget?.slug ? photo : null;
  const photoUnavailable = photoUnavailableSlug === quizTarget?.slug;
  const options = quizTarget
    ? choicesFor(
        quizTarget,
        pool,
        difficulty === "easy" ? 3 : difficulty === "medium" ? 4 : 5,
        round,
      )
    : [];
  const race = wikiRaces[difficulty];
  const raceArticle = articleBySlug[currentSlug];
  const raceGoal = articleBySlug[race.goal];
  const champTarget = [5, 12, 22, championNames.length][
    levels.findIndex((item) => item.name === difficulty)
  ];

  const resetGame = useCallback((nextDifficulty: Difficulty) => {
    if (advanceTimeoutRef.current !== null) {
      window.clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
    const nextLevel = levels.find((item) => item.name === nextDifficulty) ?? levels[0];
    setDifficulty(nextDifficulty);
    setTimeLeft(nextLevel.seconds);
    setScore(0);
    setRound(0);
    setSelected(null);
    setFeedback("");
    setCompleted(false);
    setTimeExpired(false);
    setSaveMessage("");
    setChampionInput("");
    setChampionsFound([]);
    setChampionAnswerMessage("");
    setCurrentSlug("");
    setMoves(0);
    setRacePath([]);
    setPhoto(null);
    setPhotoUnavailableSlug(null);
    savedRef.current = false;
  }, []);

  useEffect(() => {
    if (completed || (game.slug === "wiki-race" && !currentSlug)) return;
    const interval = window.setInterval(() => {
      setTimeLeft((remaining) => Math.max(0, remaining - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [completed, currentSlug, difficulty, game.slug]);

  useEffect(() => {
    if (timeLeft !== 0 || completed || (game.slug === "wiki-race" && !currentSlug)) return;
    const timeout = window.setTimeout(() => {
      setTimeExpired(true);
      setCompleted(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [completed, currentSlug, game.slug, timeLeft]);

  useEffect(
    () => () => {
      if (advanceTimeoutRef.current !== null) {
        window.clearTimeout(advanceTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (!completed || savedRef.current) return;
    savedRef.current = true;
    void saveGameResult(game.slug, difficulty, score)
      .then((synced) =>
        setSaveMessage(
          synced
            ? "Result synced to your account."
            : "Result saved to this browser. Sign in to sync it across devices.",
        ),
      )
      .catch(() => setSaveMessage("Could not save your result. Check browser storage or account settings."));
  }, [completed, difficulty, game.slug, score]);

  useEffect(() => {
    if (game.slug !== "driver-photo" || !quizTarget || selected !== null) return;
    const driver = photoDrivers.find((item) => item.slug === quizTarget.slug);
    if (!driver) return;

    let active = true;
    fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(driver.wiki)}`,
      { headers: { Accept: "application/json" } },
    )
      .then(async (response) => {
        if (!response.ok) throw new Error("The portrait source is unavailable.");
        return (await response.json()) as {
          thumbnail?: { source?: string };
          content_urls?: { desktop?: { page?: string } };
        };
      })
      .then((data) => {
        if (active && data.thumbnail?.source) {
          setPhoto({
            slug: driver.slug,
            src: data.thumbnail.source,
            page:
              data.content_urls?.desktop?.page ??
              `https://en.wikipedia.org/wiki/${encodeURIComponent(driver.wiki.replaceAll(" ", "_"))}`,
          });
        } else if (active) {
          setPhotoUnavailableSlug(driver.slug);
        }
      })
      .catch(() => {
        if (active) setPhotoUnavailableSlug(driver.slug);
      });

    return () => {
      active = false;
    };
  }, [game.slug, quizTarget, selected]);

  const finishQuizRound = (slug: string) => {
    if (selected !== null || completed) return;
    setSelected(slug);
    const correct = slug === quizTarget?.slug;
    if (correct) {
      setScore((value) => value + 1);
      setFeedback("Correct. Nice line through the corner.");
    } else {
      setFeedback(`Not quite — the answer was ${quizTarget?.title ?? "unknown"}.`);
    }
    if (round + 1 >= targets.length) {
      setCompleted(true);
    } else {
      advanceTimeoutRef.current = window.setTimeout(() => {
        setRound((value) => value + 1);
        setSelected(null);
        setFeedback("");
        advanceTimeoutRef.current = null;
      }, 1100);
    }
  };

  const submitChampion = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const answer = championInput.trim();
    if (!answer || completed) return;
    const answerKey = nameKey(answer);
    const champion = championNames.find((name) => nameKey(name) === answerKey);
    if (!champion) {
      setChampionAnswerMessage("That name isn’t in the champions list. Try another driver.");
      return;
    }
    if (championsFound.includes(champion)) {
      setChampionAnswerMessage(`${champion} is already on your board.`);
      setChampionInput("");
      return;
    }
    const nextFound = [...championsFound, champion];
    setChampionsFound(nextFound);
    setScore(nextFound.length);
    setChampionAnswerMessage(`Correct — ${champion} is a world champion.`);
    setChampionInput("");
    if (nextFound.length >= champTarget) setCompleted(true);
  };

  const makeWikiMove = (slug: string) => {
    if (completed || !raceArticle) return;
    const nextMoveCount = moves + 1;
    setMoves(nextMoveCount);
    if (!raceArticle.related.includes(slug)) {
      setFeedback("That page is not linked from here. Pick a connected article.");
      return;
    }
    const nextPath = [...racePath, slug];
    setRacePath(nextPath);
    setCurrentSlug(slug);
    setFeedback("");
    if (slug === race.goal) {
      const optimalMoves = race.route.length - 1;
      setScore(Math.max(0, 100 - Math.max(0, nextMoveCount - optimalMoves) * 12));
      setCompleted(true);
    }
  };

  const startRace = () => {
    setCurrentSlug(race.route[0]);
    setRacePath([race.route[0]]);
    setMoves(0);
    setScore(0);
    setCompleted(false);
    setTimeExpired(false);
    setFeedback("");
    setTimeLeft(level.seconds);
    savedRef.current = false;
  };

  return (
    <div className="game-player">
      <div className="game-player-heading">
        <div>
          <p className="eyebrow">{game.tag.toUpperCase()} / CHOOSE YOUR PACE</p>
          <h1>{game.title}</h1>
          <p>{game.description}</p>
        </div>
        <Link className="text-link" href="/games">← All games</Link>
      </div>
      <div className="level-picker" role="group" aria-label="Choose difficulty">
        {levels.map((item, index) => (
          <button
            className={difficulty === item.name ? `level-button active level-${item.name}` : `level-button level-${item.name}`}
            aria-pressed={difficulty === item.name}
            key={item.name}
            onClick={() => resetGame(item.name)}
            type="button"
          >
            <span>0{index + 1}</span>
            <strong>{item.name}</strong>
            <small>{item.hint}</small>
          </button>
        ))}
      </div>

      <section className={`game-board game-board-${game.slug}`}>
        <div className="game-board-top">
          <span>{level.hint.toUpperCase()}</span>
          <span className="timer-display" aria-live="polite">
            <i /> {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:{String(timeLeft % 60).padStart(2, "0")}
          </span>
          <span>SCORE <strong>{score}</strong></span>
        </div>

        {completed ? (
          <div className="game-complete">
            <span className="complete-mark">✓</span>
            <p className="eyebrow">CHECKERED FLAG</p>
            <h2>
              {timeExpired
                ? "The clock got you."
                : game.slug === "champions" && score >= champTarget
                  ? "Champions, remembered."
                  : "That’s the finish line."}
            </h2>
            <p>
              {timeExpired
                ? `${score} points on the board. Reset the game and take another lap.`
                : game.slug === "wiki-race"
                ? `You found ${raceGoal?.title ?? "the destination"} in ${moves} ${moves === 1 ? "move" : "moves"}.`
                : `${score} correct ${score === 1 ? "answer" : "answers"} on ${difficulty}.`}
            </p>
            {game.slug === "champions" && (
              <div className="answer-review">
                <span>CHAMPIONS ON YOUR BOARD · {championsFound.length}/{champTarget}</span>
                <p>{championsFound.join(" · ") || "No names recorded this lap."}</p>
              </div>
            )}
            {saveMessage && <p className="save-message" role="status">{saveMessage}</p>}
            <button className="button button-dark" onClick={() => resetGame(difficulty)} type="button">
              Race again ↻
            </button>
          </div>
        ) : game.slug === "champions" ? (
          <div className="champion-challenge">
            <p className="eyebrow">THE WORLD CHAMPIONS ROLL CALL</p>
            <h2>Name {champTarget} different drivers from the title-winning list.</h2>
            <p>
              Across {championsBySeason[0][0]}–{championsBySeason[championsBySeason.length - 1][0]}, there have been {championNames.length} different world champions.
              Difficulty sets your target; accents and punctuation don’t matter.
            </p>
            <div className="champion-meter">
              <span><strong>{championsFound.length}</strong> / {champTarget} named</span>
              <div><i style={{ width: `${Math.min(100, (championsFound.length / champTarget) * 100)}%` }} /></div>
            </div>
            <form className="answer-form" onSubmit={submitChampion}>
              <label htmlFor="champion-answer">Enter a champion’s name</label>
              <div>
                <input
                  autoComplete="off"
                  id="champion-answer"
                  onChange={(event) => setChampionInput(event.target.value)}
                  placeholder="e.g. Niki Lauda"
                  value={championInput}
                />
                <button className="button button-dark" type="submit">Lock in ↵</button>
              </div>
              <p className="answer-feedback" aria-live="polite">{championAnswerMessage}</p>
            </form>
            <div className="champion-chips">
              {championsFound.map((name) => <span key={name}>{name}</span>)}
            </div>
          </div>
        ) : isQuiz && quizTarget ? (
          <div className="quiz-challenge">
            <div className="quiz-progress">
              <span>QUESTION {String(round + 1).padStart(2, "0")}</span>
              <span>{String(targets.length).padStart(2, "0")} TOTAL</span>
            </div>
            {game.slug === "driver-photo" ? (
              <div className={`photo-stage ${photo ? "has-photo" : ""}`}>
                {currentPhoto ? (
                  <>
                    <div className="driver-photo" role="img" aria-label="Driver portrait from Wikipedia" style={{ backgroundImage: `url("${currentPhoto.src}")` }} />
                    <a href={currentPhoto.page} rel="noreferrer" target="_blank">Portrait source: Wikipedia ↗</a>
                  </>
                ) : (
                  <div className="photo-illustration">
                    <DriverPortrait slug={quizTarget.slug} />
                    <span>
                      {photoUnavailable
                        ? "ORIGINAL ILLUSTRATION · PHOTO SOURCE UNAVAILABLE"
                        : "ORIGINAL ILLUSTRATION · CHECKING PHOTO SOURCE"}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="team-mark-stage">
                {(() => {
                  const mark = teamMarks.find((item) => item.slug === quizTarget.slug);
                  return mark ? (
                    <div
                      className="team-mark"
                      style={{
                        background: `linear-gradient(135deg, ${mark.colors[0]}, ${mark.colors[1]})`,
                      }}
                      role="img"
                      aria-label="Original typographic team mark"
                    >
                      <span>CONSTRUCTOR / AA</span>
                      <strong>{mark.short}</strong>
                      <i>RACING</i>
                    </div>
                  ) : null;
                })()}
                <span>Original colorway & type — not an official team logo.</span>
              </div>
            )}
            <h2>{game.slug === "driver-photo" ? "Who’s in the frame?" : "Which team does this mark represent?"}</h2>
            <div className="quiz-options">
              {options.map((option) => (
                <button
                  className={`quiz-option ${selected === option.slug ? (option.slug === quizTarget.slug ? "correct" : "incorrect") : ""}`}
                  disabled={selected !== null}
                  key={option.slug}
                  onClick={() => finishQuizRound(option.slug)}
                  type="button"
                >
                  <span>{String(options.indexOf(option) + 1).padStart(2, "0")}</span>
                  {option.title}
                  {selected === option.slug && <i>{option.slug === quizTarget.slug ? "✓" : "×"}</i>}
                </button>
              ))}
            </div>
            <p className="quiz-feedback" aria-live="polite">{feedback}</p>
          </div>
        ) : game.slug === "wiki-race" ? (
          <div className="wiki-race-challenge">
            <p className="eyebrow">LINK TRAIL / {difficulty.toUpperCase()}</p>
            {currentSlug ? (
              <>
                <div className="race-route">
                  <span>START</span>
                  {racePath.map((slug, index) => (
                    <span className={slug === race.goal ? "route-finish" : ""} key={`${slug}-${index}`}>
                      {articleBySlug[slug]?.title ?? slug}
                    </span>
                  ))}
                  <span className="route-goal">FINISH · {raceGoal?.title}</span>
                </div>
                <h2>You’re on <Link href={`/encyclopedia/${currentSlug}`}>{raceArticle?.title}</Link>. Where next?</h2>
                <p>Click a connected article. Reach the destination in the fewest moves.</p>
                <div className="race-links">
                  {raceArticle?.related
                    .map((slug) => articleBySlug[slug])
                    .filter((item) => item !== undefined)
                    .map((item) => (
                      <button key={item.slug} onClick={() => makeWikiMove(item.slug)} type="button">
                        <small>{item.kind.toUpperCase()}</small>
                        {item.title}<span>↗</span>
                      </button>
                    ))}
                </div>
                <p className="quiz-feedback" aria-live="polite">{feedback}</p>
                <p className="move-count">MOVES <strong>{moves}</strong> / OPTIMAL {race.route.length - 1}</p>
              </>
            ) : (
              <>
                <div className="race-preview">
                  <span>{articleBySlug[race.route[0]]?.title}</span>
                  <i>···</i>
                  <span>{raceGoal?.title}</span>
                </div>
                <h2>Make the connection.</h2>
                <p>
                  Navigate the archive from <strong>{articleBySlug[race.route[0]]?.title}</strong> to <strong>{raceGoal?.title}</strong>.
                  Every click must follow a real article link.
                </p>
                <button className="button button-dark" onClick={startRace} type="button">Start the race ↗</button>
              </>
            )}
          </div>
        ) : null}
        <div className="game-board-foot">
          <span>APEX ARCHIVE / GAME DATA</span>
          <span>ALL RESULTS SAVED LOCALLY · <Link href="/account">SIGN IN TO SYNC ↗</Link></span>
        </div>
      </section>
      {game.slug === "champions" && !completed && (
        <div className="game-source-note">
          Season-by-season champion list:
          {" "}
          <a href="https://en.wikipedia.org/wiki/List_of_Formula_One_World_Drivers%27_Champions" target="_blank" rel="noreferrer">F1 World Drivers&apos; Champions ↗</a>
        </div>
      )}
    </div>
  );
}
