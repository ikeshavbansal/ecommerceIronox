import Router from "./routes/Router";

import { Toaster } from "sonner";

function App() {
    return (
        <>
            <Router />
            <Toaster richColors />
        </>
    );
}

export default App;
