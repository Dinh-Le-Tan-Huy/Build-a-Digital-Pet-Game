import { useState } from "react";
import type { Cat } from "./PetGameWrapper";

type PetGameProps = {
<<<<<<< HEAD
  cat: Cat,
=======
  cat:Cat,
>>>>>>> d68280573df51e18c6dd767d7ce3938349a3984d
  setCat: React.Dispatch<React.SetStateAction<Cat>>;
};
enum Action {
  EAT = "EAT",
  PLAY = "PLAY",
  SLEEP = "SLEEP",
}
enum PetMood {
  HAPPY,
  EXCITED,
  CONTENT,
  SAD,
  TIRED,
  SICK,
  HUNGRY,
}
const eat = (cat: Cat): Cat => {
  return {
    ...cat,
    hunger: Math.max(0, cat.hunger - 20),
    energy: Math.min(100, cat.energy + 10),
  };
};

const play = (cat: Cat): Cat => {
  return {
    ...cat,
    energy: Math.max(0, cat.energy - 20),
    happiness: Math.min(100, cat.happiness + 20),
  };
};

const sleep = (cat: Cat): Cat => {
  return {
    ...cat,
    hunger: Math.min(100, cat.hunger + 10),
    energy: Math.min(100, cat.energy + 20),
  };
};
const moodMap = new Map<PetMood, string>([
  [PetMood.HAPPY, "😊"],
  [PetMood.EXCITED, "🤩"],
  [PetMood.CONTENT, "😌"],
  [PetMood.SAD, "😢"],
  [PetMood.TIRED, "😴"],
  [PetMood.SICK, "🤢"],
  [PetMood.HUNGRY, "🤤"],
]);

const actionMap = new Map<Action, (cat: Cat) => Cat>([
  [Action.EAT, eat],
  [Action.PLAY, play],
  [Action.SLEEP, sleep],
]);
const getPetMood = (cat: Cat): PetMood => {
  if (cat.hunger > 70) {
    return PetMood.HUNGRY;
  }

  if (cat.energy < 30) {
    return PetMood.TIRED;
  }

  if (cat.happiness < 30) {
    return PetMood.SAD;
  }

  if (cat.happiness > 80 && cat.energy > 70) {
    return PetMood.EXCITED;
  }

  if (cat.happiness > 60) {
    return PetMood.HAPPY;
  }

  return PetMood.CONTENT;
};
<<<<<<< HEAD
export default function PetGame({ cat, setCat }: PetGameProps) {
  const mood = getPetMood(cat);
  const moodIcon = moodMap.get(mood);

  const handleEat = () => {
    const catEatFn = actionMap.get(Action.EAT);
    if (catEatFn) {
      setCat(catEatFn(cat));
    }
  }
  const handlePlay = () => {
    const catPlayFn = actionMap.get(Action.PLAY);
    if (catPlayFn) {
      setCat(catPlayFn(cat));
    }
  }
  const handleSleep = () => {
    const catSleepFn = actionMap.get(Action.SLEEP);
    if (catSleepFn) {
      setCat(catSleepFn(cat));
    }
  }

  return (<div>
    <div>
      <div>{cat.name}</div>
      <div>{moodIcon}</div>
      <div>
        <button onClick={handleEat}>EAT</button>
        <button onClick={handlePlay}>PLAY</button>
        <button onClick={handleSleep}>SLEEP</button>
      </div>
    </div>
    <div>
      <span>Hunger: {cat.hunger}</span>
      <span>Happiness: {cat.happiness}</span>
      <span>Energy: {cat.energy}</span>
    </div>

  </div>);
=======
export default function PetGame({cat, setCat}:PetGameProps) {
    const mood = getPetMood(cat);
    const moodIcon = moodMap.get(mood);

    const handleEat = () => {
        const catEatFn=actionMap.get(Action.EAT);
        if(catEatFn){
            setCat(catEatFn(cat));
        }
    }
    const handlePlay = () => {
        const catPlayFn=actionMap.get(Action.PLAY);
        if(catPlayFn){
            setCat(catPlayFn(cat));
        }
    }
    const handleSleep = () => {
        const catSleepFn=actionMap.get(Action.SLEEP);
        if(catSleepFn){
            setCat(catSleepFn(cat));
        }
    }

    return (<div>
        <div>
            <div>{cat.name}</div>
            <div>{moodIcon}</div>
            <div>
                <button onClick={handleEat}>EAT</button>
                <button onClick={handlePlay}>PLAY</button>
                <button onClick={handleSleep}>SLEEP</button>
            </div>
        </div>
        <div>
            <span>Hunger: {cat.hunger}</span>
            <span>Happiness: {cat.happiness}</span>
            <span>Energy: {cat.energy}</span>
        </div>
       
    </div>);
>>>>>>> d68280573df51e18c6dd767d7ce3938349a3984d
}