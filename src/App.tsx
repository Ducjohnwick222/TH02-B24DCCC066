import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ThoiTiet from "./Baitap2/thoitiet";
import SinhVien from "./Baitap2/sinhvien";
import ChiTietSinhVien from "./Baitap2/chitietsinhvien";
import TinTuc from "./Baitap2/tintuc";

const App: React.FC = () => {
  return (
    <Router>
      <div className="p-5">
        <nav className="mb-5 space-x-4">
          <Link to="/" className="text-blue-600">Thời tiết</Link>
          <Link to="/sinhvien" className="text-blue-600">Sinh viên</Link>
          <Link to="/tintuc" className="text-blue-600">Tin tức</Link>
        </nav>

        <Routes>
          <Route path="/" element={<ThoiTiet />} />
          <Route path="/sinhvien" element={<SinhVien />} />
          <Route path="/sinhvien/:id" element={<ChiTietSinhVien />} />
          <Route path="/tintuc" element={<TinTuc />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
