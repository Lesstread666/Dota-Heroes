import Navigation from "./Navigation"
import logo from '../assets/icons/dota-heroes-logo.png'

const Header = () => {
    return (
        <header className="flex flex-col items-center p-4 
                           bg-linear-to-r from-black via-orange-900 to-red-900
                           md:flex-row md:justify-between md:relative">
            <img className="w-48 h-48 object-contain md:w-48 md:h-48"
                src={logo}
                alt="Dota2 Heroes Logo" />
            <h1 className="hidden md:block absolute left-1/2 -translate-x-1/2 
                           text-5xl font-title font-bold 
                           bg-linear-to-b from-orange-300 via-orange-500 to-orange-800 
                           bg-clip-text text-transparent">
                Dota2 Heroes
            </h1>
            <Navigation />
        </header>
    )
}

export default Header