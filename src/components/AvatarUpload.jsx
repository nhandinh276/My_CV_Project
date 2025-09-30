import React from "react";

function AvatarUpload({ data, setData }) {
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setData({ ...data, avatar: reader.result });
        };
        reader.readAsDataURL(file);
    };

    const removeAvatar = () => {
        setData({ ...data, avatar: null });
    };

    return (
        <div className="avatar-upload">
            <h3>Ảnh đại diện</h3>
            {data.avatar ? (
                <div className="avatar-box">
                    <img src={data.avatar} alt="avatar" className="avatar" />
                    <button className="remove-btn" onClick={removeAvatar}>Xóa ảnh</button>
                </div>
            ) : (
                <label className="file-label">
                    Chọn ảnh
                    <input type="file" accept="image/*" onChange={handleFileChange} hidden />
                </label>
            )}
        </div>
    );
}

export default AvatarUpload;
