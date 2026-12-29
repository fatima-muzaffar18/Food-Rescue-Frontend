
// Import React StrictMode
import React from "react";

// Import React DOM
import ReactDOM from "react-dom/client";

// Import Redux Provider and store
import { Provider } from "react-redux";
import { store } from "./app/store";

// Import App component
import App from "./App";

// Import global CSS
import "./styles/global.css";
import "./index.css";

// Render the application
ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    </React.StrictMode>
);
