import Hero from "./components/Hero"
import Intro from "./components/Intro";
import Project from "./components/Project"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar";
import Work from "./components/Work";

export default function Home() {
    return (
        <>
            <Navbar/>
            <Hero/>
            <main>
                <Intro/>
                <Work/>
                <Project/>
            </main>
            <Footer/>
        </>
    );
}
