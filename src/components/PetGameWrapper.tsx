import { useState } from "react";
import PetGame from "./PetGame";
import PetName from "./PetName";

export type Cat = {
<<<<<<< HEAD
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
=======
  name: string;
  hunger: number;
  happiness: number;
  energy: number;
};
export default function PetGameWrapper() {
    
    const [cat, setCat]=useState({        
        name: "",
        hunger: 0,
        happiness: 100,
        energy:100
    });
    const [isGameStarted, setGameStart]=useState(false);
>>>>>>> d68280573df51e18c6dd767d7ce3938349a3984d

    return (
        <div>
            <h1>Digital Pet Game</h1>
            <h3>Take care of your virtual companion!</h3>
<<<<<<< HEAD

            {isGameStarted ?
                <PetGame cat={cat} setCat={setCat} /> :
                <PetName cat={cat} setCat={setCat} setGameStart={setGameStart} />}
=======
  
            {isGameStarted ? 
            <PetGame cat={cat} setCat={setCat}/> : 
            <PetName cat={cat} setCat={setCat} setGameStart={setGameStart}/>}
>>>>>>> d68280573df51e18c6dd767d7ce3938349a3984d
        </div>
    );
}