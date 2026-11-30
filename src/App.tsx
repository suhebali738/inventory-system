
import MainLayout from "./layouts/MainLayout";
import AppRoutes from "./routes/AppRoutes";
import { AppProvider } from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    </AppProvider>
  );
}

export default App;
