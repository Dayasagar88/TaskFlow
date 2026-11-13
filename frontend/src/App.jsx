
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import AppRoutes from "./routes/AppRoutes";
import AuthInitializer from "./components/common/AuthInitializer";

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AuthInitializer>
          <AppRoutes />
        </AuthInitializer>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "10px",
              background: "#134e4a",
              color: "#fff",
              fontFamily: "Instrument Sans, sans-serif",
            },
          }}
        />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
