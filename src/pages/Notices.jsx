import React, { useState } from "react";
import "./Notices.css";

const Notices = () => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [file, setFile] = useState(null);
  const [notices, setNotices] = useState([]);

  const handleUpload = (e) => {
    e.preventDefault();

    if (!title || !date || !file) {
      alert("Please fill all fields");
      return;
    }

    const newNotice = {
      id: Date.now(),
      title,
      date,
      pdf: URL.createObjectURL(file),
    };

    setNotices([newNotice, ...notices]);
    setTitle("");
    setDate("");
    setFile(null);
  };

  const handleDelete = (id) => {
    setNotices(notices.filter((notice) => notice.id !== id));
  };

  return (
    <div className="notices-container">
      <h1 className="notices-heading">📢 Notices</h1>

      {/* Upload Form */}
      <form className="upload-form" onSubmit={handleUpload}>
        <input
          type="text"
          placeholder="Notice Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">Upload Notice</button>
      </form>

      {/* Notices List */}
      <div className="notice-list">
        {notices.length === 0 && (
          <p className="empty">No notices uploaded</p>
        )}

        {notices.map((notice) => (
          <div className="notice-card" key={notice.id}>
            <div>
              <h3>{notice.title}</h3>
              <p>📅 {notice.date}</p>
            </div>

            <div className="actions">
              <a
                href={notice.pdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                View PDF
              </a>

              <button onClick={() => handleDelete(notice.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notices;
