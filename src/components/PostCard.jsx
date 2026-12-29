import { useState } from "react";

function getInitials(name = "") {
  return name.trim().split(/\s+/).slice(-2).map(part => part[0]).join("").toUpperCase();
}

function formatCommentTime(timestamp) {
  if (!timestamp) return "Vừa xong";
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "Vừa xong";
  return date.toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function CommentItem({ comment, postId, user, onComment, onLikeComment, depth = 0 }) {
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState("");
  const liked = (comment.likedBy || []).includes(user?.id);

  function submitReply(event) {
    event.preventDefault();
    if (!replyText.trim()) return;
    onComment(postId, replyText, comment.id);
    setReplyText("");
    setReplying(false);
  }

  return <div className={`comment-thread ${depth > 0 ? "nested-comment" : ""}`}>
    <div className="comment-item">
      <div className="comment-avatar">{getInitials(comment.author)}</div>
      <div className="comment-content-wrap">
        <div className="comment-bubble">
          <strong>{comment.author}</strong>
          <p>{comment.content}</p>
        </div>
        <div className="comment-meta-actions">
          <time dateTime={new Date(comment.createdAt || Date.now()).toISOString()}>{formatCommentTime(comment.createdAt)}</time>
          <button type="button" className={liked ? "comment-liked" : ""} onClick={() => onLikeComment(postId, comment.id)}>{liked ? "Đã thích" : "Thích"} · { (comment.likedBy || []).length }</button>
          <button type="button" onClick={() => setReplying(value => !value)}>Trả lời</button>
        </div>
        {replying && <form className="reply-form" onSubmit={submitReply}>
          <input autoFocus value={replyText} onChange={event => setReplyText(event.target.value)} placeholder={`Trả lời ${comment.author}...`} maxLength={300}/>
          <button disabled={!replyText.trim()}>Gửi</button>
          <button type="button" className="cancel-reply" onClick={() => {setReplying(false);setReplyText("");}}>Hủy</button>
        </form>}
      </div>
    </div>
    {(comment.replies || []).map(reply => <CommentItem key={reply.id} comment={reply} postId={postId} user={user} onComment={onComment} onLikeComment={onLikeComment} depth={depth + 1}/>)}
  </div>;
}

function PostCard({ post, onLike, onComment, onLikeComment, onDeletePost, onUpdatePost, onOpenProfile, user }) {
  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content || "");
  const [editImage, setEditImage] = useState(post.image || "");
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);
  const liked = (post.likedBy || []).includes(user?.id);
  const isOwner = post.authorId === user?.id;

  function submitComment(event) {
    event.preventDefault();
    if (!commentText.trim()) return;
    onComment(post.id, commentText);
    setCommentText("");
    setShowComments(true);
  }

  return <article className="post-card">
    <div className="post-meta"><div className="author-block">
      {post.authorId ? <button className="author-profile-button" onClick={() => onOpenProfile?.(post.authorId)} aria-label={`Xem trang cá nhân ${post.author}`}>{post.avatar ? <img className="author-avatar author-avatar-image" src={post.avatar} alt=""/> : <div className={`author-avatar avatar-${String(post.id).length % 5}`}>{getInitials(post.author)}</div>}</button> : (post.avatar ? <img className="author-avatar author-avatar-image" src={post.avatar} alt=""/> : <div className={`author-avatar avatar-${String(post.id).length % 5}`}>{getInitials(post.author)}</div>)}
      <div className="author-info">{post.authorId ? <button className="author-name-button" onClick={() => onOpenProfile?.(post.authorId)}>{post.author}</button> : <strong>{post.author}</strong>}<span>Thành viên cộng đồng <i>·</i> {post.time}</span></div>
    </div>
    {isOwner ? <div className="post-owner-actions"><button className="edit-post-button" type="button" onClick={() => { setEditContent(post.content || ""); setEditImage(post.image || ""); setEditing(value => !value); }}>✎ Sửa bài</button><button className="delete-post-button" type="button" onClick={() => onDeletePost(post.id)} title="Xóa bài viết của bạn">Xóa bài</button></div> : <button className="more-button" type="button" aria-label="Tùy chọn bài viết" title="Bài viết cộng đồng">···</button>}
    </div>
    {editing && <form className="post-edit-form" onSubmit={event => { event.preventDefault(); if (!editContent.trim() && !editImage) return; onUpdatePost(post.id, { content: editContent, image: editImage }); setEditing(false); }}>
      <label>Chỉnh sửa nội dung<textarea value={editContent} onChange={event => setEditContent(event.target.value)} rows={4} maxLength={2000} placeholder="Bạn đang nghĩ gì?"/></label>
      {editImage && <div className="post-edit-image-preview"><img src={editImage} alt="Ảnh xem trước"/><button type="button" onClick={() => setEditImage("")}>Gỡ ảnh</button></div>}
      <label className="post-edit-upload">＋ Thay ảnh đính kèm<input type="file" accept="image/*" onChange={event => { const file = event.target.files?.[0]; if (!file) return; if (!file.type.startsWith("image/") || file.size > 3 * 1024 * 1024) { alert("Vui lòng chọn ảnh hợp lệ, tối đa 3MB."); event.target.value = ""; return; } const reader = new FileReader(); reader.onload = () => setEditImage(reader.result); reader.readAsDataURL(file); }}/></label>
      <div className="post-edit-actions"><button type="button" onClick={() => setEditing(false)}>Hủy</button><button type="submit" disabled={!editContent.trim() && !editImage}>Lưu thay đổi</button></div>
    </form>}
    {!editing && post.content && <p className="post-content">{post.content}{post.editedAt && <small className="post-edited-label"> · Đã chỉnh sửa</small>}</p>}
    {!editing && post.image && <img className="post-image" src={post.image} alt="Ảnh đính kèm bài viết"/>}
    {post.location && <p className="post-location">⌖ Có vị trí đính kèm · {Number(post.location.lat).toFixed(5)}, {Number(post.location.lng).toFixed(5)}</p>}
    <div className="post-engagement"><span>💜 {post.likes || 0} lượt thích</span><button type="button" onClick={() => setShowComments(value => !value)}>{(post.comments || []).length} bình luận</button></div>
    <div className="post-divider"/>
    <div className="post-actions"><button className={`like-button ${liked ? "is-liked" : ""}`} onClick={() => onLike(post.id)}><span>{liked ? "♥" : "♡"}</span> {liked ? "Đã thích" : "Thích"}</button><button className="comment-action" onClick={() => setShowComments(value => !value)}>▤ Bình luận</button><button className="share-action" onClick={() => { if (navigator.clipboard) navigator.clipboard.writeText(`${post.author}: ${post.content || "Ảnh trên Letters Social"}`); }}>↗ Chia sẻ</button></div>
    {showComments && <section className="comments-area">
      <form className="comment-form" onSubmit={submitComment}><div className="comment-avatar">{getInitials(user?.name)}</div><input value={commentText} onChange={event => setCommentText(event.target.value)} placeholder="Viết bình luận..." maxLength={300}/><button disabled={!commentText.trim()}>Gửi</button></form>
      {(post.comments || []).map(comment => <CommentItem key={comment.id} comment={comment} postId={post.id} user={user} onComment={onComment} onLikeComment={onLikeComment}/>)}
      {(post.comments || []).length === 0 && <small className="no-comments">Chưa có bình luận. Hãy là người đầu tiên!</small>}
    </section>}
  </article>;
}
export default PostCard;
