import axios from "axios";

export async function getmeals(cat) {
  let url = "";

  if (cat === "All") {
    url = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
  } else {
    url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`;
  }

  const { data } = await axios.get(url);
  return data.meals;
}
