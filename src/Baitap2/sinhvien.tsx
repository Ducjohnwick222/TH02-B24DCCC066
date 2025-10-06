import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface User {
  id: number;
  name: string;
  email: string;
}

const SinhVien: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <motion.div
      className="p-8 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg max-w-3xl mx-auto mt-8"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold mb-4 text-purple-700 text-center">
        🧑‍🎓 Danh sách sinh viên
      </h2>
      <ul className="space-y-3">
        {users.map((user) => (
          <motion.li
            key={user.id}
            whileHover={{ scale: 1.02 }}
            className="p-4 bg-white rounded-xl shadow hover:shadow-lg border border-gray-100 transition-all"
          >
            <Link
              to={`/sinhvien/${user.id}`}
              className="text-blue-700 font-semibold hover:underline"
            >
              {user.name}
            </Link>
            <p className="text-gray-600">{user.email}</p>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default SinhVien;
