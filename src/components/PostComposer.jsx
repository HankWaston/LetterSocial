import { useRef, useState } from "react";

function PostComposer({ user, onCreatePost, sending = false, location = null, onClearLocation }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [imageName, setImageName] = useState("");
  const inputRef = useRef(null);

  function handleImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { alert("Vui lòng chọn tệp hình ảnh."); return; }
    if (file.size > 3 * 1024 * 1024) { alert("Ảnh tối đa 3MB để phù hợp bản demo lưu trên trình duyệt."); event.target.value = ""; return; }
    const reader = new FileReader();
    reader.onload = () => { setImage(reader.result); setImageName(file.name); };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!content.trim() && !image) return;
    const success = await onCreatePost(content, image, location);
    if (success) {
      setContent(""); setImage(""); setImageName("");
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return <form className="composer-card" onSubmit={handleSubmit}>
    <div className="composer-heading">
      <div className="composer-avatar">{user.avatar ? <img src={user.avatar} alt=""/> : user.name.trim().split(/\s+/).slice(-2).map(x => x[0]).join("").toUpperCase()}</div>
      <div><strong>Chia sẻ điều bạn đang nghĩ</strong><span>Xin chào {user.name}, cộng đồng đang lắng nghe bạn.</span></div>
    </div>
    <textarea className="composer-textarea" value={content} onChange={e => setContent(e.target.value)} placeholder="Bạn đang nghĩ gì? Chia sẻ với mọi người..." rows={3} maxLength={1000}/>
    {location && <div className="composer-location"><span>⌖ Có vị trí đính kèm · {location.lat.toFixed(5)}, {location.lng.toFixed(5)}</span><button type="button" onClick={onClearLocation}>Bỏ vị trí</button></div>}
    {image && <div className="image-preview-wrap"><img className="composer-image-preview" src={image} alt="Ảnh xem trước"/><button type="button" className="remove-image" onClick={() => {setImage("");setImageName("");if(inputRef.current)inputRef.current.value="";}}>×</button><small>{imageName}</small></div>}
    <div className="composer-bottom"><div className="composer-tools"><label className="attach-image">▧ <span>Ảnh / Video</span><input ref={inputRef} type="file" accept="image/*" onChange={handleImage} hidden/></label><small>{content.length}/1000</small></div><button type="submit" disabled={sending || (!content.trim() && !image)}>{sending ? "Đang gửi..." : <><span>＋</span> Đăng bài</>}</button></div>
  </form>;
}
export default PostComposer;
