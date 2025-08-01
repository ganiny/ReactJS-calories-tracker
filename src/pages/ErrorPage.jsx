/*eslint-disable */
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";


export function ErrorPage() {
    const [counter, setCounter] = useState(10);
    const interval = useRef();
    const navigateToHome = useNavigate();
    useNavigate();
    useEffect(() => {
        if (counter === 0) {
            clearInterval(interval.current);
            navigateToHome("/");
        } 
    }, [counter]);
    useEffect(() => {
        interval.current = setInterval(() => {
            setCounter(prev => prev -  1);
        }, 1000);

        return () => clearInterval(interval.current);
    }, []);
    return (
        <>
            <h1>Page Not Found</h1>
            <p>Redirecting to home page in {counter} seconds</p>
            <p>Or Click <Link to="/">Home</Link> to go back to the home page</p>
        </>
    );
}
