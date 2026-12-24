import React, { useState } from "react";
import { cardsData } from "../data/data";

function shuffleCards(cards) {
  const shuffled = [...cards];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function Board() {
  const [shuffledCards, setShuffledCards] = useState(() => shuffleCards(cardsData));
  const [selectedCards, setSelectedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [showWin, setShowWin] = useState(false);

  const playAgain = () => {
    setShuffledCards(shuffleCards(cardsData));
    setSelectedCards([]);
    setMatchedCards([]);
    setShowWin(false);
  };

  const handleshow = (index) => {
    if (
      selectedCards.length === 2 ||
      selectedCards.includes(index) ||
      matchedCards.includes(index)
    ) return;

    const nextSelection = [...selectedCards, index];
    setSelectedCards(nextSelection);

    if (nextSelection.length === 2) {
      const [firstIndex, secondIndex] = nextSelection;
      if (shuffledCards[firstIndex].image === shuffledCards[secondIndex].image) {
        const nextMatchedCards = [...matchedCards, firstIndex, secondIndex];
        setMatchedCards(nextMatchedCards);
        setSelectedCards([]);
        if (nextMatchedCards.length === shuffledCards.length) {
          setTimeout(() => setShowWin(true), 500);
        }
      } else {
        setTimeout(() => setSelectedCards([]), 800);
      }
    }
  };

  return (
    <>
      <div className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-3 rounded-3xl bg-white/70 p-4 shadow-2xl shadow-indigo-950/10 backdrop-blur-sm sm:grid-cols-4 sm:gap-5 sm:p-6">
        {shuffledCards.map((card, index) => (
          <div key={index} className="perspective-midrange">
            <button
              type="button"
              onClick={() => handleshow(index)}
              aria-label={selectedCards.includes(index) || matchedCards.includes(index) ? `Card ${index + 1}: ${card.image}` : `Hidden card ${index + 1}`}
              className={`relative aspect-square w-full rounded-2xl text-5xl shadow-md shadow-indigo-950/10 transition-transform duration-500 transform-3d hover:-translate-y-1 sm:rounded-3xl sm:text-6xl ${selectedCards.includes(index) || matchedCards.includes(index) ? "transform-[rotateY(180deg)]" : ""}`}
            >
              <span className="absolute inset-0 flex items-center justify-center rounded-2xl border border-indigo-100 bg-linear-to-br from-indigo-500 to-violet-600 text-white backface-hidden sm:rounded-3xl">?</span>
              <span className={`absolute inset-0 flex items-center justify-center rounded-2xl border bg-linear-to-br from-white to-indigo-50 backface-hidden transform-[rotateY(180deg)] sm:rounded-3xl ${matchedCards.includes(index) ? "border-emerald-300" : "border-indigo-100"}`}>
                {card.image}
              </span>
            </button>
          </div>
        ))}
      </div>

      {showWin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="win-title">
          <div className="w-full max-w-sm rounded-3xl border border-white/70 bg-white p-7 text-center shadow-2xl shadow-indigo-950/30 animate-[pop_300ms_ease-out]">
            <div className="mb-3 text-5xl" aria-hidden="true">🎉</div>
            <h2 id="win-title" className="text-2xl font-bold text-indigo-950">You did it!</h2>
            <p className="mt-2 text-indigo-700">All pairs matched. Play another round?</p>
            <div className="mt-6 flex justify-center gap-3">
              <button type="button" onClick={() => setShowWin(false)} className="rounded-xl border border-indigo-200 px-4 py-2 font-semibold text-indigo-700 transition hover:bg-indigo-50">Not now</button>
              <button type="button" onClick={playAgain} className="rounded-xl bg-indigo-600 px-5 py-2 font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:bg-indigo-700">Play Again</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Board;
