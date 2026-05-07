import HeroesCard from "../components/HeroesCard"

const HeroesPage = () => {
    return (
        <div className="page">
            <div className="mainBody">
                <h2 className="subtitle">Welcome to Heroes Page</h2>
                <p className="description">Agility is one of the three primary attributes that grants attack speed and armor to every hero. Agility heroes also gain attack damage per point of agility.</p>
                <HeroesCard />
            </div>
        </div>
    )
}

export default HeroesPage 