import React from "react";
import ClaudeRecipe from "./ClaudeRecipe";
import IngredientsList from "./IngredientsList";
import { getRecipeFromHf } from "../ai";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipe, setRecipe] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const ingredientsListItems = ingredients.map((ingredient) => (
    <li className="text-[#475467] leading-7" key={ingredient}>
      {ingredient}
    </li>
  ));

  function handleSubmit(formData) {
    const value = formData.get("ingredient").trim();

    if (!value) return;
    setIngredients((prev) => [...prev, value]);
  }

  async function getRecipe() {
    setLoading(true);
    try {
      const recipeMarkdown = await getRecipeFromHf(ingredients);
      setRecipe(recipeMarkdown);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="py-7.5 px-2.5">
      <form action={handleSubmit} className="flex justify-center gap-3 mb-7">
        <input
          name="ingredient"
          type="text"
          aria-label="Add ingredient"
          placeholder="e.g. Oregano"
          className="rounded-md py-2.5 px-3.25 border border-gray-500 md:flex-1 min-w-37.5 max-w-100"
        />

        <button
          type="submit"
          className="rounded-md bg-black text-white border-0 px-3 text-sm w-37.5"
        >
          + Add Ingredient
        </button>
      </form>

      {ingredients.length > 0 && (
        <IngredientsList
          ingredients={ingredients}
          ingredientsListItems={ingredientsListItems}
          getRecipe={getRecipe}
          isLoading={loading}
        />
      )}
      {recipe && <ClaudeRecipe recipe={recipe} />}
    </main>
  );
}
