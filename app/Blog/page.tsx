import Nav from "../elements/nav";
import { PostOne } from "./Posts/Post1";
import { GetAllPosts } from "../lib/PostHandler";
import Markdown from "react-markdown";
export default function Blog() {
  const posts = GetAllPosts()
  return (
    <div className="flex font-sans flex-col justify-center items-center">
      <Nav activePage="Blog" />
      <div id="HeroImage" className="w-full h-[50vh] items-center justify-center zackBLOGGGGimage m-5"></div>
      <div id="LineBreak" className="flex w-[90%] h-0.5 bg-black rounded justify-center align-center items-center mb-5"></div>
      {/* <PostOne></PostOne> Temporarily deprecated */}
      <div>
        <div>Sportin a resounding {posts.length} posts...</div>
        <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <div id="Title" className="flex w-full h-full justify-center items-center align-center text-center flex-col">
            <h1 className="text-center font-bold">{post.title}</h1>
            <p className="text-center">{post.date}</p>
          </div>
          <div id="LineBreak" className="flex w-full h-0.5 bg-black rounded justify-center align-center items-center mb-5 mt-5"></div>
            <div className="!prose">
              <Markdown>{post.content}</Markdown>
            </div>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
