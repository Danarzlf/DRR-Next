import { getLastPost } from '@/lib/api'
import PostList from '@/components/PostList'

export default async function Home() {

  const posts = await getLastPost();
  console.log(posts)

  return (
    <>
      <div className="main-heading">
        <h1>Selamat Datang di NextJS News</h1>
        <p className="subtitle">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minima repellat ducimus sunt, sequi iure maxime nobis magnam velit suscipit assumenda.</p>
      </div>

      <PostList posts={posts}/>
    </>
  );
}
