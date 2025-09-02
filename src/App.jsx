import { Suspense, lazy } from "react";
import { Routes, Route, Link } from "react-router-dom";

const Main = lazy(() => import("./pages/Main.jsx"));
const Search = lazy(() => import("./pages/Search.jsx"));
const Favorite = lazy(() => import("./pages/Favorite.jsx"));
const Detail = lazy(() => import("./pages/Detail.jsx"));

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-black text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">포켓몬 도감</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-red-400">메인</Link>
          <Link to="/favorite" className="hover:text-red-400">찜</Link>
          <Link to="/search" className="hover:text-red-400">검색</Link>
        </nav>
      </header>

      <main className="p-4">
        <Suspense fallback={<p>로딩 중...</p>}>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/search" element={<Search />} />
            <Route path="/favorite" element={<Favorite />} />
            <Route path="/detail/:id" element={<Detail />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
