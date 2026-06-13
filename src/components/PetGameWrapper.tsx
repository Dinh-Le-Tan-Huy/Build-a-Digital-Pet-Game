import { useState } from "react";
import PetGame from "./PetGame";
import PetName from "./PetName";

export type Cat = {
    name: string;
    hunger: number;
    happiness: number;
    energy: number;
};
export default function PetGameWrapper() {

    const [cat, setCat] = useState({
        name: "",
        hunger: 0,
        happiness: 100,
        energy: 100
    });
    const [isGameStarted, setGameStart] = useState(false);

    return (
        <div>
            <h1>Digital Pet Game</h1>
            <h3>Take care of your virtual companion!</h3>

            {isGameStarted ?
                <PetGame cat={cat} setCat={setCat} /> :
                <PetName cat={cat} setCat={setCat} setGameStart={setGameStart} />}
        </div>
    );
}