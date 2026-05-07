import { useState } from "react"
import type { Hero } from "../types/Hero"
import { getImageURL } from "../utils/getImageUrl"

const FavoritesPage = () => {

    const [favorites, setFavorites] = useState<Hero[]>(() => {
        
        const savedFavorites = localStorage.getItem("favoriteHeroes")

        if (savedFavorites) {
            return JSON.parse(savedFavorites)
        }

        return []
    })

    const removeFromFavorites = (id: number) => {
        const updated = favorites.filter(hero => hero.id !== id)
        setFavorites(updated)

        localStorage.setItem("favoriteHeroes", JSON.stringify(updated))
    }

    return (
        <div className="page">
            <div className="mainBody">
                <h2 className="subtitle">Welcome to Favorites Heroes Page</h2>

                <p className="description">
                    This page contains all heroes you have marked as your favorites.
                    It allows you to quickly access the heroes you prefer and build your own selection for future matches.
                </p>

                {favorites.length === 0 ? (
                    <p className="text-center text-xl">No favorite heroes yet.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                        {favorites.map((hero) => (
                            <div
                                key={hero.id}
                                className="flex flex-col items-center justify-center p-4   aspect-square rounded-xl
                                           bg-linear-to-r from-black via-orange-900 to-red-900"
                            >
                                <h3 className="text-3xl font-semibold 
                                               bg-linear-to-r from-orange-300 via-orange-500 to-orange-700 bg-clip-text text-transparent">

                                    {hero.name}
                                </h3>

                                <img
                                    className="w-64 h-64 object-contain"
                                    alt={hero.name}
                                    src={getImageURL(hero.image)}
                                />

                                <div className="p-2 text-center text-2xl text-amber-600">{hero.type}</div>
                                <div className="p-2 text-center text-2xl text-amber-600">{hero.role}</div>
                                <p className="p-2 text-center text-2xl text-amber-600">{hero.description}</p>

                                <button
                                    className="text-[18px] text-orange-700 mt-2 p-4 bg-red-900 rounded hover:bg-red-800"
                                    onClick={() => removeFromFavorites(hero.id)}
                                >
                                    ❌ Remove from favorites
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default FavoritesPage