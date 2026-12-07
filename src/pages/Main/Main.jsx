import styles from './styles.module.css'
import NewsBanner from "../../components/NewsBanner/NewsBanner.jsx";
import { useEffect, useState } from "react";
import { getNews } from "../../api/apiNews.js";
import NewsList from "../../components/NewsList/NewsList.jsx";
import Skeleton from "../../components/Skeleton/Skeleton.jsx";
import Pagination from "../../components/Pagination/Pagination.jsx";
import Categories from "../../components/Categories/Categories.jsx";

const Main = () => {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [category, setCategory] = useState("");
  const totalPage = 10;
  const pageSize = 10;

  const fetchNews = async (currentPage) => {
    try {
      setIsLoading(true);
      const { results } = await getNews("", currentPage, pageSize, category);
      setNews(results.filter((a) => a.type === "article"));
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(currentPage);
  }, [currentPage, category]);


  const handleCategoryChange = (id) => {
      setCategory(id);
      setCurrentPage(1);
    };


  return (
    <>
    <Categories active={category} onChange={handleCategoryChange} />
    <main className={styles.main}>
      {news.length > 0 && !isLoading
        ? <NewsBanner item={news[0]} />
        : <Skeleton type={'banner'} count={1} />}
      {!isLoading
        ? <NewsList news={news} />
        : <Skeleton type={'item'} count={10} />}
      <Pagination
        page={currentPage}
        totalPages={totalPage}
        onChange={setCurrentPage}
      />
    </main>
    </>
  );
};

export default Main;