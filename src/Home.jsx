import {ThemeContext}  from "./ThemeContext"
import { useContext } from "react"

export default function Home() {
    const { theme , toggleTheme } = useContext(ThemeContext);

    return (
        <div className={`app-${theme}`} id='Home'>
            <h1>Home</h1>
            <div>{theme}</div>
            <button onClick={toggleTheme}>Toggle theme</button>
        </div>
    )
}