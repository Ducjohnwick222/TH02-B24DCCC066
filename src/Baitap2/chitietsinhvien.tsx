import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

const ChiTietSinhVien: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!user) return <p className="p-5 text-center">Đang tải dữ liệu...</p>;

  return (
    <motion.div
      className="p-8 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg max-w-md mx-auto mt-8"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl font-bold mb-4 text-purple-700 text-center">
        📘 Chi tiết sinh viên
      </h2>
      <p className="text-gray-700"><b>Tên:</b> {user.name}</p>
      <p className="text-gray-700"><b>Email:</b> {user.email}</p>
      <p className="text-gray-700"><b>Điện thoại:</b> {user.phone}</p>
      <p className="text-gray-700"><b>Website:</b> {user.website}</p>

      <div className="text-center mt-6">
        <Link
          to="/sinhvien"
          className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition"
        >
          ← Quay lại danh sách
        </Link>
      </div>
    </motion.div>
  );
};

export default ChiTietSinhVien;
