import { getAllPost } from '@/lib/api'
import PostList from '@/components/PostList'

export default async function Page() {

  const posts = await getAllPost();

  return (
    <>
      <div className="main-heading">
        <h2>Daftar Tulisan</h2>
        <p className="subtitle">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minima repellat ducimus sunt, sequi iure maxime nobis magnam velit suscipit assumenda.</p>
      </div>

      <PostList posts={posts}/>
    </>
  );
}
