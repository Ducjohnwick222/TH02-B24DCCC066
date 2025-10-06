import React, { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: string;
  title: string;
  summary: string;
  url: string;
  image_url: string;
  published_at: string;
}

const TinTuc: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles/?limit=10")
      .then((res) => setArticles(res.data.results))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-5 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-3">Tin tức</h2>
      {articles.map((a) => (
        <div key={a.id} className="mb-5 border-b pb-3">
          <img
            src={a.image_url}
            alt={a.title}
            className="w-72 mb-3 rounded-md"
          />
          <h3 className="font-semibold text-lg">{a.title}</h3>
          <p>{a.summary.slice(0, 150)}...</p>
          <a
            href={a.url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600"
          >
            Đọc thêm tại SpaceNews
          </a>
          <p className="text-gray-500 text-sm mt-1">
            Ngày đăng: {new Date(a.published_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default TinTuc;
