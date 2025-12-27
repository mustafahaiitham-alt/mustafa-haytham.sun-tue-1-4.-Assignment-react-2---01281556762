import React, { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import axios from "axios";

export default function Description() {
  const { id } = useParams();
  const [meal, setMeal] = useState();
  const [loading, setLoading] = useState(true);


useEffect(() => {
   setLoading(true)
  axios
    .get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then((res) => {
      if (res.data.meals) {
        setMeal(res.data.meals[0]);
      } else {
        setMeal(null);
      }
      setLoading(false);
    })
    .catch(() => {
      setMeal(null);
      setLoading(false);
    });
}, [id]);

if (loading) {
  return <p className="text-center mt-10">Loading</p>;
}

if (!meal) {
  return <Navigate to="*" />;
}


  return <>
      <div className="container mx-auto bg-orange-50">
        <div className="w-full p-4 pb-20">
          <h1 className="text-2xl font-bold font-serif">
            {meal.strMeal}
          </h1>

          <div className="grid grid-cols-3 mt-2 gap-2.5 items-start">
            <div>
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full rounded-md"
              />

              <div className="flex justify-center items-center gap-2 mt-3">
                {meal.strYoutube && 
                  <a
                    className="rounded-md bg-red-800 text-white px-2"
                    href={meal.strYoutube}
                  >
                    Youtube
                  </a>
                }

                {meal.strSource && 
                  <a
                    className="rounded-md bg-green-800 text-white px-2"
                    href={meal.strSource}
                  >
                    Source
                  </a>
              }
              </div>
            </div>

            <p className="text-xs px-2">
              {meal.strInstructions}
            </p>

            <div className="recipe-card bg-white p-2 rounded-md">
              <h1 className="font-bold">Ingredients</h1>
              <hr className="bg-gray-100 border-none h-0.5 mt-1" />

              {[...Array(20)].map((_, i) => {
                const ingredient = meal[`strIngredient${i + 1}`];
                const measure = meal[`strMeasure${i + 1}`];

                return (
                  ingredient && 
                    <div
                      key={i}
                      className="flex justify-between mt-2 pb-1 border-b text-xs"
                    >
                      <span>{ingredient}</span>
                      <span>{measure}</span>
                    </div>
                  
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  
}

