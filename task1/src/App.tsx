import React from "react";
import Intro from "./components/Intro";
import Experience from "./components/Experience";
import Skills from "./components/Skills";


export default function App() {
    return (
        <div className="App">
            <Intro/>
            <Experience/>
            <Skills/>
        </div>
    );
}
