import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
import { setDishes } from "../slices/dishesSlice";
import { setRanking } from "../slices/rankingsSlice";
import "./Voting.css";

const Voting = () => {
  const dispatch = useDispatch();
  // const navigate = useNavigate(); // Initialize useNavigate
  const dishes = useSelector((state) => state.dishes);
  const rankings = useSelector((state) => state.rankings);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/syook/react-dishpoll/main/db.json")
      .then((res) => res.json())
      .then((data) => dispatch(setDishes(data)))
      .catch((err) => console.error("Error fetching dishes:", err));
  }, [dispatch]);

  const handleRankChange = (dishId, rank) => {
    dispatch(setRanking({ dishId, rank: parseInt(rank) }));
  };

  return (
    <div className="voting-container">
      <h2>Vote for Your Favorite Dish</h2>
      <div className="card-container">
        {dishes.map((dish) => (
          <div className="card" key={dish.id}>
            <img src={dish.image} alt={dish.dishName} className="card-image" />
            <h3 className="card-title">{dish.dishName}</h3>
            <p>{dish.description}</p>
            <select
              className="vote-button"
              value={rankings[dish.id] || ""}
              onChange={(e) => handleRankChange(dish.id, e.target.value)}
            >
              <option value="">No Rank</option>
              <option value="1">Rank 1</option>
              <option value="2">Rank 2</option>
              <option value="3">Rank 3</option>
            </select>
          </div>
        ))}
      </div>
      {/* <button className="results-button" onClick={() => navigate("/results")}>
        View Results
      </button> */}
    </div>
  );
};

export default Voting;