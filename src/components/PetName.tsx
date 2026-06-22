import { useState } from "react";
import type { Cat } from "./PetGameWrapper";

type PetNameProps = {
  setGameStart: React.Dispatch<React.SetStateAction<boolean>>;
  setCat: React.Dispatch<React.SetStateAction<Cat>>;
<<<<<<< HEAD
  cat: Cat
=======
  cat:Cat
>>>>>>> d68280573df51e18c6dd767d7ce3938349a3984d
};

export default function PetName({
  cat,
  setCat,
  setGameStart,
}: PetNameProps) {
<<<<<<< HEAD
  const [name, setName] = useState(cat.name);
=======
  const [name, setName]=useState(cat.name);
>>>>>>> d68280573df51e18c6dd767d7ce3938349a3984d
  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const petName = formData.get("petName");

    if (!petName?.toString().trim()) {
      alert("Please enter your pet's name");
      return;
    }

    setGameStart(true);
<<<<<<< HEAD
    setCat({ ...cat, name: name })
=======
    setCat({...cat, name:name})
>>>>>>> d68280573df51e18c6dd767d7ce3938349a3984d
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="petName"
        value={name}
<<<<<<< HEAD
        onChange={(e) => handleChange(e)}
=======
        onChange={(e)=>handleChange(e)}
>>>>>>> d68280573df51e18c6dd767d7ce3938349a3984d
      />

      <button type="submit">
        Start Game
      </button>
    </form>
  );
}