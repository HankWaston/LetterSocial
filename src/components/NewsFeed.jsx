import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike, onComment, onLikeComment, onDeletePost, onUpdatePost, onOpenProfile, user }) {
  useEffect(() => {
    console.log("NewsFeed mounted");
    return () => console.log("NewsFeed unmounted");
  }, []);

  return <section className="feed">
    <div className="feed-count"><span className="live-dot"/> {posts.length} bài viết trong cộng đồng</div>
    {posts.map(post => <PostCard key={post.id} post={post} onLike={onLike} onComment={onComment} onLikeComment={onLikeComment} onDeletePost={onDeletePost} onUpdatePost={onUpdatePost} onOpenProfile={onOpenProfile} user={user}/>)}
  </section>;
}
export default NewsFeed;
