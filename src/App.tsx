import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import "./App.css";
// import Login from "./pages/Login/Login";
import RoutesPage from "./router/RoutesPage";

function App() {
  const queryClient = new QueryClient();

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <RoutesPage />
      </QueryClientProvider>
    </>
  );
}



export default App;
