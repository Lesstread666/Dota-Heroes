import { useEffect, useState } from "react"
import { HeroesData } from "../data/heroesData"
import { getImageURL } from "../utils/getImageUrl"
import type { Hero } from "../types/Hero"

const HeroesCard = () => {

    const [favorites, setFavorites] = useState<Hero[]>(() => {

        const savedFavorites = localStorage.getItem("favoriteHeroes")

        if (savedFavorites) {
            return JSON.parse(savedFavorites)
        }
        return []
    })

    useEffect(() => {
        localStorage.setItem("favoriteHeroes", JSON.stringify(favorites))
    }, [favorites])

    const addToFavorites = (hero: Hero) => {
        const alreadyFavorite = favorites.some(favorite => favorite.id === hero.id)

        if (alreadyFavorite) return

        setFavorites([...favorites, hero])
    }


    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
            {HeroesData.map((hero) => {
                const isFavorite = favorites.some(favorite => favorite.id === hero.id)
                return (
                    <div
                        key={hero.id}
                        className="flex flex-col items-center p-4 
                        h-full rounded-xl 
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
                        <p className="p-2 text-center text-lg text-amber-600 min-h-[80px]">
                            {hero.description}
                        </p>

                        <button
                            className={`mt-auto text-[18px] p-3 rounded 
                            ${isFavorite ? "bg-green-900 text-emerald-400" : "bg-amber-900 text-amber-400 hover:bg-amber-800"}`}
                            onClick={() => addToFavorites(hero)}
                            disabled={isFavorite}
                        >
                            {isFavorite ? "✔ Saved" : "⭐ Add to favorites"}
                        </button>
                    </div>
                )
            })}
        </div>
    )
}

export default HeroesCard