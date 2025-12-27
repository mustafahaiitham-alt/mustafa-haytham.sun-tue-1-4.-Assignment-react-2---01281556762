import React, { useState, useEffect } from "react";
import sideimg from "../../assets/25224_294121_10150_image.jpg";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { getmeals } from "../Meals/api";
export default function Recipes() {
  const [categories, setCategories] = useState([]);
  const [allmeals, setallmeals] = useState([]);
  const [active, setactive] = useState("All");
  async function getCategories() {
    try {
      const { data } = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/list.php?c=list"
      );
      setCategories(data.meals);
    } catch (err) {
      console.log(err);
    }
  }

  async function handleMeals(cat) {
  const meals = await getmeals(cat);
  setallmeals(meals);
}

  useEffect(() => {
    getCategories();
    handleMeals("All");
  }, []);

  return (
    <>
      <div className="container mx-auto bg-orange-50">
        <div className="w-full p-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#f9a03f] via-[#f29724] to-[#e76f51] bg-clip-text text-transparent font-serif">
            Learn, Cook, Eat Your Food
          </h1>

          <div className="navs mt-4 flex gap-2 flex-wrap">
            <NavLink
              onClick={() => {
                setactive("All");
                handleMeals("All");
              }}
              className={`text-xs border rounded-3xl px-3  transition-all duration-200
      ${
        active === "All"
          ? "bg-black text-white"
          : "border-gray-200 hover:bg-white"
      }
    `}
            >
              All
            </NavLink>

     {categories.map((meals, index) => (
  <NavLink
    key={index}
    onClick={() => {
      setactive(meals.strCategory);
      handleMeals(meals.strCategory);
    }}
    className={`text-xs border rounded-3xl px-3 transition-all duration-200
      ${
        active === meals.strCategory
          ? "bg-black text-white"
          : "border-gray-200 hover:bg-white"
      }`}
  >
    {meals.strCategory}
  </NavLink>
))}
          </div>

          <div className="grid grid-cols-4 gap-6 mt-16">
            {allmeals.map((meal) => (
              <div
                key={meal.idMeal}
                className="bg-white shadow-lg rounded-3xl pt-20 pb-3 px-4 relative text-center hover:scale-105 transition duration-300 group mt-6"
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-28 h-28 rounded-full object-cover absolute -top-10 left-1/2 -translate-x-1/2 shadow-lg bg-white p-1 transition-transform duration-700 group-hover:rotate-[360deg]"
                />
                <h3 className="font-bold">{meal.strMeal.slice(0,8)}</h3>
                 {meal.strArea && <p className="mb-2.5 text-xs">{meal.strArea}</p>}
                <NavLink
                  className="rounded-2xl font-serif text-sm text-white bg-green-700 py-1 px-4 hover:bg-green-900"
                  to={`/recipe/${meal.idMeal}`}
                >
                  view recipe
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
