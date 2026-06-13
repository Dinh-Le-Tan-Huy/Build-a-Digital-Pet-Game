const { useState, useEffect } = React;

interface StatBarProps {
    label: string;
    value: number;
    icon: string;
    reverse?: boolean;
}

function getStatColorClass(value: number): string {
    return value >= 70 ? "high" : value >= 40 ? "medium" : "low";
}

function StatBar({ label, value, icon, reverse = false }: StatBarProps) {
    const colorClass = getStatColorClass(!reverse ? value : 100 - value);
    return (
        <div className="stat-bar stat">
            <div className="stat-header">
                <div className="stat-label">
                    <span className="stat-icon">{icon}</span>
                    <span className="stat-name">{label}</span>
                </div>
                <span className="stat-value">{Math.round(value)}%</span>
            </div>

            <div className="stat-progress">
                <div className={`stat-fill ${colorClass}`} style={{ width: `${value}%` }} />
            </div>
        </div>
    );
}

enum PetAction {
    NONE,
    EAT,
    PLAY,
    SLEEP
}

interface Pet {
    name: string;
    happiness: number;
    hunger: number;
    energy: number;
    species: string;
}

enum PetMood {
    HAPPY,
    EXCITED,
    CONTENT,
    SAD,
    TIRED,
    SICK,
    HUNGRY
}

export const STAT_DECAY_RATES = {
    hunger: 10,
    happiness: 5,
    energy: 5
};

const UPDATE_INTERVAL = 30 * 1000;

export function calculatePetMood(pt: Pet): PetMood {
    const { hunger, happiness, energy } = pt;

    if (hunger > 70) return PetMood.HUNGRY;
    if (energy < 30) return PetMood.TIRED;
    if (happiness < 30) return PetMood.SAD;
    if (happiness > 80 && energy > 70) return PetMood.EXCITED;
    if (happiness > 60) return PetMood.HAPPY;
    return PetMood.CONTENT;
}

const moodEmojiMap: Record<PetMood, string> = {
    [PetMood.HAPPY]: "😺",
    [PetMood.EXCITED]: "😻",
    [PetMood.CONTENT]: "😸",
    [PetMood.SAD]: "😿",
    [PetMood.TIRED]: "😽",
    [PetMood.SICK]: "🙀",
    [PetMood.HUNGRY]: "😹"

};

interface usePetProps {
    isGameStarted: boolean;
    setGameStarted: React.Dispatch<React.SetStateAction<boolean>>
}

function usePet({ isGameStarted }: usePetProps) {
    let [pet, setPet] = useState<Pet>({
        name: "",
        happiness: 100,
        hunger: 0,
        energy: 100,
        species: "Cat"
    });

    useEffect(() => {
        if (!isGameStarted) return;
        const interval = setInterval(() => {
            setPet((pet) => ({
                ...pet,
                happiness: Math.max(pet.happiness - 5, 0),
                hunger: Math.min(pet.hunger + 5, 100)
            }));
        }, UPDATE_INTERVAL);

        return () => clearInterval(interval);
    }, [isGameStarted]);

    function doAction(action: PetAction) {
        switch (action) {
            case PetAction.EAT:
                feedPet();
                break;
            case PetAction.SLEEP:
                restPet();
                break;
            case PetAction.PLAY:
                playWithPet();
                break;
        }
    }

    function feedPet() {
        setPet((pet) => ({
            ...pet,
            hunger: Math.max(pet.hunger - STAT_DECAY_RATES.hunger, 0),
            energy: Math.min(pet.energy + STAT_DECAY_RATES.energy, 100)
        }));
    }

    function playWithPet() {
        setPet((pet) => ({
            ...pet,
            energy: Math.max(pet.energy - STAT_DECAY_RATES.energy, 0),
            happiness: Math.min(pet.happiness + STAT_DECAY_RATES.happiness, 100)
        }));
    }

    function restPet() {
        setPet((pet) => ({
            ...pet,
            hunger: Math.min(pet.hunger + STAT_DECAY_RATES.hunger, 100),
            energy: Math.min(pet.energy + STAT_DECAY_RATES.energy, 100)
        }));
    }

    return {
        pet,
        doAction,
        setName: (name: string) => setPet({ ...pet, name })
    };
}

export const PetGame = () => {
    const [isGameStarted, setGameStarted] = useState(false);
    let { pet, doAction, setName } = usePet({ isGameStarted, setGameStarted });

    const [fact, setFact] = useState<string | null>("");

    useEffect(() => {
        fetch("https://cat-facts-api.freecodecamp.rocks/api/catfacts/random").then(res => res.json()).then(fact => setFact(fact)).catch(err => {
            setFact("Sorry, we're not able to retrieve your cat fact right now");
        });
    }, []);

    function startGame() {
        const petName = (document.getElementById("pet-name") as HTMLInputElement).value;
        if (!petName) return;
        setName(petName);
        setGameStarted(true);
    }

    return (
        <main>
            <header>
                <h1>Digital Pet Game</h1>
                <p>Take care of your virtual companion!</p>
            </header>

            {isGameStarted && (
                <section className="base-container game-container">
                    <div className="pet-screen">
                        <div className="pet-sprite">
                            {moodEmojiMap[calculatePetMood(pet)]}
                        </div>
                        <h2 className="pet-name">{pet.name}</h2>
                    </div>
                    <div className="pet-buttons">
                        <button onClick={() => doAction(PetAction.EAT)} className="pet-button pet-buttons-left" id="eat-action">EAT</button>

                        <button onClick={() => doAction(PetAction.PLAY)} className="pet-button pet-buttons-center" id="play-action">PLAY</button>

                        <button onClick={() => doAction(PetAction.SLEEP)} className="pet-button pet-buttons-right" id="sleep-action">SLEEP</button>
                    </div>
                </section>
            )}

            {isGameStarted && (
                <section className="stats-grid">
                    <StatBar label="Hunger" value={pet.hunger} icon="🍔" reverse />
                    <StatBar label="Happiness" value={pet.happiness} icon="😊" reverse />
                    <StatBar label="Energy" value={pet.energy} icon="🔋" reverse />
                </section>
            )}

            <section className="base-container info-panel">
                {!isGameStarted ? (
                    <form className="start-questions">
                        <label htmlFor="pet-name">What is your pet's name?</label>
                        <input id="pet-name" name="pet-name" required={true} pattern="[A-Za-z0-9]{1,20}" />

                        <button id="set-name-btn" onClick={startGame}>Start Game</button>
                    </form>
                ) : (
                    <div id="hud">
                        <p id="pet-species">Species: {pet.species}</p>
                        <p id="pet-fact"><b>Pet Fact:</b> {fact}</p>
                    </div>
                )}
            </section>
        </main>

    );


};



/*

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Digital Pet Game</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Tektur:wght@400..900&display=swap" rel="stylesheet">

        <link rel="stylesheet" href="./styles.css" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.development.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.development.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.26.5/babel.min.js"></script>
    <script
      data-plugins="transform-modules-umd"
      type="text/babel"
      src="./index.tsx"
    ></script>
  </head>
  <body>
    <div id="root"></div>
    <script
      data-plugins="transform-modules-umd"
      type="text/babel"
      data-presets="react"
      data-type="module"
    >
      import { PetGame } from './index.tsx';
      ReactDOM.createRoot(document.getElementById('root')).render(<PetGame />);
    </script>
  </body>
</html>

*/