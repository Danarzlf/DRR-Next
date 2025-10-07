import { getDetailPost } from "@/lib/api";  

interface PageProps {
    params: {
        id: number
    }
}

async function page({params}:PageProps) {

    const {id} = await params;
    const post = await getDetailPost(id);
    console.log(post)

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  )
}

export default page
