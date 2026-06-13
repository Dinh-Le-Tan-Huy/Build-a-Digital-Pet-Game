import { useState } from "react";
import type { Cat } from "./PetGameWrapper";

type PetNameProps = {
  setGameStart: React.Dispatch<React.SetStateAction<boolean>>;
  setCat: React.Dispatch<React.SetStateAction<Cat>>;
  cat: Cat
};

export default function PetName({
  cat,
  setCat,
  setGameStart,
}: PetNameProps) {
  const [name, setName] = useState(cat.name);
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
    setCat({ ...cat, name: name })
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
        onChange={(e) => handleChange(e)}
      />

      <button type="submit">
        Start Game
      </button>
    </form>
  );
}