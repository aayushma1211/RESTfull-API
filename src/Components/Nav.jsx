import { Link } from "react-router-dom"
export default function Nav(){
    return(
        <nav>
            <ul>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/animal'>Animal</Link></li>
                <li><Link to='/vehicle'>Vehicle</Link></li>
                <li><Link to='/country'>Country</Link></li>
            </ul>
            

        </nav>
    )
}