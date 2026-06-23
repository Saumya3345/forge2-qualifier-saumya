import { useState } from "react";

export default function App() {
  const [cards, setCards] = useState([
    { id: 1, title: "Setup OpenClaw", list: "Todo" },
    { id: 2, title: "Connect Slack", list: "Doing" },
    { id: 3, title: "Deploy Project", list: "Done" }
  ]);

  const moveCard = (id) => {
    setCards(
      cards.map((card) => {
        if (card.id !== id) return card;

        if (card.list === "Todo") return { ...card, list: "Doing" };
        if (card.list === "Doing") return { ...card, list: "Done" };

        return card;
      })
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Forge2 Kanban Board</h1>

      <div style={{ display: "flex", gap: "20px" }}>
        {["Todo", "Doing", "Done"].map((list) => (
          <div
            key={list}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              width: "250px"
            }}
          >
            <h2>{list}</h2>

            {cards
              .filter((card) => card.list === list)
              .map((card) => (
                <div
                  key={card.id}
                  style={{
                    border: "1px solid #999",
                    borderRadius: "6px",
                    padding: "10px",
                    marginBottom: "10px"
                  }}
                >
                  <p>{card.title}</p>

                  <button onClick={() => moveCard(card.id)}>
                    Move
                  </button>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}