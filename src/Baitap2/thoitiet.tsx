import React, { useState } from "react";
import axios from "axios";

const ThoiTiet: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchWeather = async () => {
    if (!city) {
      setError("Vui lòng nhập tên thành phố!");
      setWeather(null);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`https://wttr.in/${city}?format=j1`);
      setWeather(res.data);
    } catch (err) {
      setError("Không tìm thấy thông tin thời tiết!");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg transition-all duration-300 hover:shadow-blue-300">
        <h1 className="text-3xl font-bold mb-6 text-center text-indigo-600 flex items-center justify-center gap-2">
          🌤️ Ứng dụng thời tiết
        </h1>

        {/* Ô nhập thành phố */}
        <div className="flex mb-6">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Nhập tên thành phố..."
            className="flex-grow border-2 border-indigo-300 rounded-l-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={fetchWeather}
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-5 py-2 rounded-r-lg transition-all"
          >
            Xem
          </button>
        </div>

        {/* Thông báo lỗi */}
        {error && (
          <p className="text-red-500 font-medium text-center mb-3">{error}</p>
        )}

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500 animate-pulse">
            Đang tải dữ liệu...
          </p>
        )}

        {/* Kết quả */}
        {weather && !loading && (
          <div className="mt-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-5 shadow-inner">
            <h2 className="text-xl font-semibold mb-4 text-indigo-700 flex items-center gap-2">
              ☁️ Thông tin thời tiết
            </h2>
            <p className="text-gray-800">
              <strong>Nhiệt độ:</strong>{" "}
              {weather.current_condition[0].temp_C}°C
            </p>
            <p className="text-gray-800">
              <strong>Tốc độ gió:</strong>{" "}
              {weather.current_condition[0].windspeedKmph} km/h
            </p>
            <p className="text-gray-800">
              <strong>Độ ẩm:</strong>{" "}
              {weather.current_condition[0].humidity}%
            </p>
            <p className="text-gray-800">
              <strong>Thời gian:</strong> {new Date().toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThoiTiet;
