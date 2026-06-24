import { useEffect, useState } from "react";
import { getNews } from "../services/newsApi";

function NewsWidget() {
  const [articles, setArticles] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await getNews();
        setArticles(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchNews();
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % articles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [articles]);

  if (articles.length === 0) {
    return <p>Loading news...</p>;
  }

  const article = articles[current];

  return (
    <div>
      <h2>Latest News</h2>

      <img
        src={article.urlToImage}
        alt={article.title}
        width="250"
      />

      <h3>{article.title}</h3>

      <p>{article.description}</p>
    </div>
  );
}

export default NewsWidget;