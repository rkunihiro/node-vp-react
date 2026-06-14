import { createRoot } from "react-dom/client";

function App() {
    return (
        <>
            <h1 className="text-3xl font-bold underline">Hello, world!</h1>
        </>
    );
}

addEventListener("load", async () => {
    const div = document.createElement("div");
    document.body.appendChild(div);

    const root = createRoot(div);
    root.render(<App />);
});
