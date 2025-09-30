import React from "react";

function CVForm({ data, setData }) {
    const handleChange = (section, field, value) => {
        setData((prev) => ({
            ...prev,
            [section]: { ...prev[section], [field]: value }
        }));
    };

    const addItem = (section, item) => {
        setData((prev) => ({
            ...prev,
            [section]: [...prev[section], item]
        }));
    };

    const removeItem = (section, index) => {
        setData((prev) => ({
            ...prev,
            [section]: prev[section].filter((_, i) => i !== index)
        }));
    };

    const updateItem = (section, index, field, value) => {
        setData((prev) => {
            const updated = [...prev[section]];
            updated[index] = { ...updated[index], [field]: value };
            return { ...prev, [section]: updated };
        });
    };

    const resetForm = () => {
        if (window.confirm("Bạn có chắc muốn xóa toàn bộ nội dung đã nhập?")) {
            setData({
                personal: { name: "", title: "", email: "", phone: "", address: "" },
                objective: "",
                skills: [],
                education: [],
                experience: [],
                activities: [],
                certificates: [],
                avatar: null
            });
        }
    };

    return (
        <div className="form">
            {/* Thông tin cá nhân */}
            <h2>Thông tin cá nhân</h2>
            <label>Họ tên</label>
            <input
                type="text"
                value={data.personal.name}
                onChange={(e) => handleChange("personal", "name", e.target.value)}
            />
            <label>Chức danh</label>
            <input
                type="text"
                value={data.personal.title}
                onChange={(e) => handleChange("personal", "title", e.target.value)}
            />
            <label>Email</label>
            <input
                type="email"
                value={data.personal.email}
                onChange={(e) => handleChange("personal", "email", e.target.value)}
            />
            <label>Số điện thoại</label>
            <input
                type="text"
                value={data.personal.phone}
                onChange={(e) => handleChange("personal", "phone", e.target.value)}
            />
            <label>Địa chỉ</label>
            <input
                type="text"
                value={data.personal.address}
                onChange={(e) => handleChange("personal", "address", e.target.value)}
            />

            <label>Mục tiêu nghề nghiệp</label>
            <textarea
                value={data.objective}
                onChange={(e) => setData({ ...data, objective: e.target.value })}
            />

            {/* Kỹ năng */}
            <h2>Kỹ năng</h2>
            <input
                type="text"
                placeholder="Nhập kỹ năng"
                onKeyDown={(e) => {
                    if (e.key === "Enter" && e.target.value.trim() !== "") {
                        addItem("skills", e.target.value);
                        e.target.value = "";
                    }
                }}
            />
            <ul>
                {data.skills.map((s, i) => (
                    <li key={i}>
                        {s} <button onClick={() => removeItem("skills", i)}>❌</button>
                    </li>
                ))}
            </ul>

            {/* Học vấn */}
            <h2>Học vấn</h2>
            <button
                onClick={() =>
                    addItem("education", { school: "", major: "", time: "" })
                }
            >
                ➕ Thêm học vấn
            </button>
            {data.education.map((edu, i) => (
                <div key={i} className="block">
                    <input
                        type="text"
                        placeholder="Trường"
                        value={edu.school}
                        onChange={(e) => updateItem("education", i, "school", e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Ngành"
                        value={edu.major}
                        onChange={(e) => updateItem("education", i, "major", e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Thời gian"
                        value={edu.time}
                        onChange={(e) => updateItem("education", i, "time", e.target.value)}
                    />
                    <button onClick={() => removeItem("education", i)}>❌</button>
                </div>
            ))}

            {/* Kinh nghiệm */}
            <h2>Kinh nghiệm</h2>
            <button
                onClick={() =>
                    addItem("experience", {
                        company: "",
                        position: "",
                        time: "",
                        desc: ""
                    })
                }
            >
                ➕ Thêm kinh nghiệm
            </button>
            {data.experience.map((exp, i) => (
                <div key={i} className="block">
                    <input
                        type="text"
                        placeholder="Công ty"
                        value={exp.company}
                        onChange={(e) => updateItem("experience", i, "company", e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Chức vụ"
                        value={exp.position}
                        onChange={(e) => updateItem("experience", i, "position", e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Thời gian"
                        value={exp.time}
                        onChange={(e) => updateItem("experience", i, "time", e.target.value)}
                    />
                    <textarea
                        placeholder="Mô tả"
                        value={exp.desc}
                        onChange={(e) => updateItem("experience", i, "desc", e.target.value)}
                    />
                    <button onClick={() => removeItem("experience", i)}>❌</button>
                </div>
            ))}

            {/* Hoạt động */}
            <h2>Hoạt động</h2>
            <button
                onClick={() =>
                    addItem("activities", { name: "", time: "", desc: "" })
                }
            >
                ➕ Thêm hoạt động
            </button>
            {data.activities.map((act, i) => (
                <div key={i} className="block">
                    <input
                        type="text"
                        placeholder="Tên hoạt động"
                        value={act.name}
                        onChange={(e) => updateItem("activities", i, "name", e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Thời gian"
                        value={act.time}
                        onChange={(e) => updateItem("activities", i, "time", e.target.value)}
                    />
                    <textarea
                        placeholder="Mô tả"
                        value={act.desc}
                        onChange={(e) => updateItem("activities", i, "desc", e.target.value)}
                    />
                    <button onClick={() => removeItem("activities", i)}>❌</button>
                </div>
            ))}

            {/* Chứng chỉ */}
            <h2>Chứng chỉ</h2>
            <button
                onClick={() =>
                    addItem("certificates", { name: "", time: "" })
                }
            >
                ➕ Thêm chứng chỉ
            </button>
            {data.certificates.map((cer, i) => (
                <div key={i} className="block">
                    <input
                        type="text"
                        placeholder="Tên chứng chỉ"
                        value={cer.name}
                        onChange={(e) => updateItem("certificates", i, "name", e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Năm"
                        value={cer.time}
                        onChange={(e) => updateItem("certificates", i, "time", e.target.value)}
                    />
                    <button onClick={() => removeItem("certificates", i)}>❌</button>
                </div>
            ))}

            {/* Nút Xóa toàn bộ */}
            <div className="form-actions">
                <button type="button" className="reset-btn" onClick={resetForm}>
                    🗑️ Xóa toàn bộ
                </button>
            </div>
        </div>
    );
}

export default CVForm;
