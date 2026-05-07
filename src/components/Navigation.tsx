import { NavLink } from 'react-router-dom'

const Navigation = () => {
    return (
        <ul className="flex flex-col items-center gap-4 md:flex-row md:gap-8">
            <li>
                <NavLink
                    className="button"
                    to="/">
                    Home
                </NavLink>
            </li>

            <li>
                <NavLink
                    className="button"
                    to="/heroes">
                    Heroes
                </NavLink>
            </li>

             <li>
                <NavLink
                    className="button"
                    to="/favorites">
                    Favorites
                </NavLink>
            </li>
        </ul>
    )
}

export default Navigation