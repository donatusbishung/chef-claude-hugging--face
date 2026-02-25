export default function IngredientsList({
  ingredients,
  ingredientsListItems,
  getRecipe,
  isLoading,
}) {
  return (
    <section className="mb-7 text-left w-[70%] mx-auto">
      <h2>Ingredients on hand:</h2>
      <ul className="ingredients-list mb-12" aria-live="polite">
        {ingredientsListItems}
      </ul>
      {ingredients.length > 3 && (
        <div className="get-recipe-container flex justify-between items-center text-left bg-[#F0EFEB] rounded-lg py-2.5 px-7">
          <div>
            <h3 className="leading-7 font-medium text-lg">
              Ready for a recipe?
            </h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button onClick={getRecipe} disabled={isLoading}>
            {isLoading ? "Generating..." : "Get a recipe"}
          </button>
        </div>
      )}
    </section>
  );
}
