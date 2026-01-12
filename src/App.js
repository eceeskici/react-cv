import React from "react";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="card">
        <h1>Ece Eskici</h1>
        <p><strong>Bölüm:</strong> Bilgisayar Programcılığı</p>
        <p><strong>Üniversite:</strong> Kapadokya Üniversitesi</p>
        <p><strong>Akademik Yıl:</strong> 2025 - 2026</p>
      </div>

      <div className="card">
        <h2>Yetenekler</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
        </ul>
      </div>

      <div className="card">
        <h2>İş / Staj Deneyimi</h2>
        <p>Henüz iş veya staj deneyimi bulunmamaktadır.</p>
      </div>

      <div className="card">
        <h2>Hobiler & İlgi Alanları</h2>
        <p>Web tasarımı öğrenmek, teknoloji trendlerini takip etmek.</p>
      </div>

      <div className="card social">
        <h2>Sosyal Medya</h2>
        <a href="https://www.instagram.com/eceeeskici/" target="_blank" rel="noreferrer">
          <FaInstagram size={30} />
        </a>
        <a href="https://www.linkedin.com/login" target="_blank" rel="noreferrer">
          <FaLinkedin size={30} />
        </a>
        <a href="https://twitter.com/login" target="_blank" rel="noreferrer">
          <FaTwitter size={30} />
        </a>
      </div>
    </div>
  );
}

export default App;

