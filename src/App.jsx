import React, { useState } from 'react';
import { Smile, Frown, Coffee, Brain, Utensils, RefreshCw } from 'lucide-react';

const HUMORS = [
  { id: 'happy', label: 'Feliz / Celebrando', icon: Smile, category: 'Dessert', color: 'bg-yellow-500' },
  { id: 'stressed', label: 'Estressado', icon: Frown, category: 'Comfort Food', query: 'pasta', color: 'bg-red-500' },
  { id: 'tired', label: 'Cansado / Sem Energia', icon: Coffee, category: 'Breakfast', color: 'bg-blue-500' },
  { id: 'focused', label: 'Focado / Produtivo', icon: Brain, category: 'Seafood', color: 'bg-green-500' },
];

export default function App() {
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState(null);
  const [currentHumor, setCurrentHumor] = useState('');

  const fetchRecipe = async (humor) => {
    setLoading(true);
    setCurrentHumor(humor.label);
    try {
      // Buscando receitas por categoria na TheMealDB API
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${humor.category}`);
      const data = await response.json();
      
      if (data.meals) {
        // Pegar uma receita aleatória da categoria filtrada
        const randomIndex = Math.floor(Math.random() * data.meals.length);
        const mealId = data.meals[randomIndex].idMeal;
        
        // Buscar detalhes da receita escolhida
        const detailResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
        const detailData = await detailResponse.json();
        setRecipe(detailData.meals[0]);
      }
    } catch (error) {
      console.error("Erro ao buscar receita:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-6 flex flex-col items-center">
      <header className="text-center my-8">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          🍽️ MoodBites
        </h1>
        <p className="text-gray-400 mt-2">Como você está se sentindo hoje? Escolha seu humor e descubra o prato ideal!</p>
      </header>

      {/* Grid de Humores */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full">
        {HUMORS.map((humor) => {
          const Icon = humor.icon;
          return (
            <button
              key={humor.id}
              onClick={() => fetchRecipe(humor)}
              className={`p-6 rounded-2xl border border-gray-800 flex flex-col items-center gap-3 transition-all hover:scale-105 hover:border-purple-500 bg-gray-800/50`}
            >
              <Icon className="w-8 h-8 text-purple-400" />
              <span className="font-medium text-sm text-center">{humor.label}</span>
            </button>
          );
        })}
      </div>

      {/* Área do Resultado */}
      <main className="mt-12 max-w-2xl w-full">
        {loading && (
          <div className="flex justify-center items-center gap-2 text-purple-400 animate-pulse">
            <RefreshCw className="animate-spin" /> Cozinhando ideias baseadas no seu humor...
          </div>
        )}

        {recipe && !loading && (
          <div className="bg-gray-800 rounded-3xl overflow-hidden border border-gray-700 shadow-xl animate-fadeIn">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-64 object-cover" />
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider bg-purple-900/50 text-purple-300 px-3 py-1 rounded-full">
                Humor: {currentHumor}
              </span>
              <h2 className="text-2xl font-bold mt-3 text-white">{recipe.strMeal}</h2>
              <p className="text-gray-400 text-sm mt-1">Origem: {recipe.strArea} | Categoria: {recipe.strCategory}</p>
              
              <h3 className="font-semibold mt-6 mb-2 text-purple-400 flex items-center gap-2">
                <Utensils className="w-4 h-4" /> Modo de Preparo sugerido:
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                {recipe.strInstructions}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}