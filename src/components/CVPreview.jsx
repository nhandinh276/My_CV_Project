import React, { useState } from "react";
import "../Preview.css";
import html2canvas from "html2canvas";

function CVPreview({ data }) {
    const [showModal, setShowModal] = useState(false);

    const handleView = () => setShowModal(true);
    const handleClose = () => setShowModal(false);

    const handleSave = async () => {
        const cvElement = document.querySelector(".cv-clean"); // bản không có nút
        if (!cvElement) return;

        const canvas = await html2canvas(cvElement, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        let defaultName = data.personal.name
            ? `${data.personal.name.replace(/\s+/g, "_")}_CV.png`
            : "my-cv.png";

        let fileName = prompt("Nhập tên file CV:", defaultName);
        if (!fileName) return;

        if (!fileName.toLowerCase().endsWith(".png")) {
            fileName += ".png";
        }

        const link = document.createElement("a");
        link.href = imgData;
        link.download = fileName;
        link.click();
    };

    // Component hiển thị CV (dùng cho cả ngoài và modal)
    const CVLayout = ({ showButtons, extraClass }) => (
        <div className={`cv ${extraClass || ""}`}>
            <div className="sidebar">
                {data.avatar && <img src={data.avatar} alt="avatar" className="avatar" />}
                <h2>{data.personal.name || "Họ tên"}</h2>
                <p>{data.personal.title || "Chức danh"}</p>
                <p>📧 {data.personal.email}</p>
                <p>📞 {data.personal.phone}</p>
                <p>📍 {data.personal.address}</p>

                <h3>Kỹ năng</h3>
                <ul>
                    {data.skills.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
            </div>

            <div className="content">
                <section>
                    <h3>Mục tiêu nghề nghiệp</h3>
                    <p>{data.objective}</p>
                </section>

                <section>
                    <h3>Học vấn</h3>
                    {data.education.map((edu, i) => (
                        <p key={i}><b>{edu.school}</b> - {edu.major} ({edu.time})</p>
                    ))}
                </section>

                <section>
                    <h3>Kinh nghiệm</h3>
                    {data.experience.map((exp, i) => (
                        <div key={i}>
                            <b>{exp.position}</b> tại {exp.company} ({exp.time})
                            <p>{exp.desc}</p>
                        </div>
                    ))}
                </section>

                <section>
                    <h3>Hoạt động</h3>
                    {data.activities.map((act, i) => (
                        <div key={i}>
                            <b>{act.name}</b> ({act.time})
                            <p>{act.desc}</p>
                        </div>
                    ))}
                </section>

                <section>
                    <h3>Chứng chỉ</h3>
                    {data.certificates.map((cer, i) => (
                        <p key={i}>{cer.name} ({cer.time})</p>
                    ))}
                </section>

                {showButtons && (
                    <div className="cv-buttons">
                        <button className="btn view-btn" onClick={handleView}>👁️ Xem</button>
                        <button className="btn save-btn" onClick={handleSave}>💾 Lưu CV</button>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <>
            {/* Hiển thị bản chính với nút */}
            <CVLayout showButtons={true} />

            {/* Modal hiển thị CV mà KHÔNG có nút */}
            {showModal && (
                <div className="modal-overlay" onClick={handleClose}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={handleClose}>✖</button>
                        <CVLayout showButtons={false} />
                    </div>
                </div>
            )}

            {/* Bản ẩn để xuất PNG (không có nút) */}
            <div style={{ position: "absolute", top: "-9999px", left: "-9999px" }}>
                <CVLayout showButtons={false} extraClass="cv-clean" />
            </div>
        </>
    );
}

export default CVPreview;
