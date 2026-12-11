import { useState, useEffect } from "react";
import NewsList from "./components/NewsList";
import Pagination from "./components/Pagination";
import "./App.css";

function App() {
  const [news, setNews] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const postsPerPage = 5;
  const totalPosts = 100;

  const totalPages = Math.ceil(totalPosts / postsPerPage);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${postsPerPage}`,
        );

        if (!response.ok) {
          throw new Error("Không thể lấy dữ liệu bài báo");
        }

        const data = await response.json();

        setNews(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [currentPage]);

  // Chuyển trang
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="container">
      <h1>News App</h1>

      <p className="subtitle">Danh sách bài báo mới nhất</p>

      {loading && <p>Đang tải dữ liệu...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <NewsList news={news} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}

export default App;
