import Vehicle from "./Blogs/Vehicle"
import Animal from "./Blogs/Animal"
import Country from "./Blogs/Country"
import Home from "./Blogs/Home"
import { Route,Routes } from "react-router-dom"
export default function Section(){
    return(
        <section>
            <Routes>
                <Route path ='/' element ={<Home title ={'Home page'}/>}/>
                <Route path ='/animal' element ={<Animal title ={'Animals'}/>}/>
                <Route path ='/vehicle' element ={<Vehicle title ={'Vehicles'}/>}/>
                <Route path ='/country' element ={<Country title ={'Countries'}/>}/>

            </Routes>
        </section>
    )
}