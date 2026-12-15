function getInitials(name) {
  return name.split(" ").slice(-2).map(part => part[0]).join("").toUpperCase();
}

function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);
  return (
    <article className="post-card">
      <div className="post-meta">
        <div className="author-block">
          <div className={`author-avatar avatar-${post.id % 5}`}>{getInitials(post.author)}</div>
          <div className="author-info"><strong>{post.author}</strong><span>Thành viên cộng đồng <i>·</i> {post.time}</span></div>
        </div>
        <button className="more-button" aria-label="Tùy chọn bài viết">···</button>
      </div>
      <p className="post-content">{post.content}</p>
      <div className="post-divider" />
      <div className="post-actions">
        <span className="like-total"><span className="like-bubble">♥</span>{post.likes} lượt thích</span>
        <button className="like-button" onClick={() => onLike(post.id)}><span>♡</span> Thích bài viết</button>
      </div>
    </article>
  );
}
export default PostCard;
