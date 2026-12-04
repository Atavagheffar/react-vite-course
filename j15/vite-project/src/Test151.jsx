import axios, { Axios } from "axios";
import React, { useEffect, useState } from "react";

const Test151 = () => {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [pbody, setPbody] = useState("");
  // ------------------------------------------------------------------
  useEffect(() => {
    // fetch("https://jsonplaceholder.typicode.com/posts ")
    //   .then((response) => response.json())
    //   .then((json) => console.log(json));

    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      //   .then((response) => console.log(response));
      //   **************************** response.data or response.status or ...
      .then((response) => setPosts(response.data));
  }, []);

  const posthandler = () => {
    console.log(title, pbody);
    axios
      .post("https://jsonplaceholder.typicode.com/posts", { title, pbody })
      .then((res) => console.log(res));
  };
  // ------------------------------------------------------------------

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="body..."
          value={pbody}
          onChange={(e) => setPbody(e.target.value)}
        />
        <button onClick={posthandler}>post</button>
      </div>
      <ul>
        {posts.map((item) => (
          <li key={item.id}> {item.title} </li>
        ))}
      </ul>
    </div>
  );
};

export default Test151;
