import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/home/home"
import Benedito from "./pages/school/benedito/benedito";
import Another from "./pages/school/another/another";
export default function Rotas() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Benedito" element={<Benedito/>} />
                <Route path="/Escola-Mgs" element={<Another/>} />
            </Routes>
        </BrowserRouter>
    )
}