import { BrowserRouter, Routes, Route } from "react-router-dom";
import IssueListPage from "./pages/IssueListPage";
import IssueDetailPage from "./pages/IssueDetailPage";
import NavBar from "./components/NavBar";

export default function App() {
    return (
        <div className="pt-13">
            <BrowserRouter>
                <NavBar />
                <Routes>
                    <Route path="/" element={<IssueListPage />} />
                    <Route
                        path="/issues/:number"
                        element={<IssueDetailPage />}
                    />
                </Routes>
            </BrowserRouter>
        </div>
    );
}
