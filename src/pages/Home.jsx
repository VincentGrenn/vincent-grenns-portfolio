import { useState } from "react";

function Home() {
    const [clicks, setClicks] = useState(0);

    return (
        <div className="p-8">
            <img src="/images/react.svg" className="w-40 rounded-medium" />
            <h1 className="text-5xl font-bold">Vincent Grenn</h1>
            <button onClick={() => setClicks(clicks + 1)}>
                Clicked {clicks} times
            </button>
            <p className="text-x1">I am a student.</p>
        </div>
    );
}

export default Home;