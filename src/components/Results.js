import React from "react";
import { useSelector } from "react-redux";
import "./Results.css";
import { useNavigate } from "react-router-dom";

const Results = () => {
  const dishes = useSelector((state) => state.dishes);
  const navigate = useNavigate(); 
  const rankings = useSelector((state) => state.rankings);

  const rankedDishes = dishes.filter((dish) => rankings[dish.id]);

  return (
    <div className="results-container">
      <h2>Poll Results</h2>
      {rankedDishes.length > 0 ? (
        <ul>
          {rankedDishes
            .sort((a, b) => rankings[a.id] - rankings[b.id]) // Sort dishes by rank
            .map((dish) => (
              <li key={dish.id}>
                <img src={dish.image} alt={dish.dishName} className="result-image" />
                <h3>{dish.dishName}</h3>
                <p>{dish.description}</p>
                <p>Rank: {rankings[dish.id]}</p>
              </li>
            ))}
        </ul>
      ) : (
        <>
          <p>No votes yet!</p>
          <button className="results-button" onClick={() => navigate("/voting")}>
            Go to Voting
          </button>
        </>
      )}
    </div>
);
};

export default Results;