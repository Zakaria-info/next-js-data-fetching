// const getPost = async()=>{
//     const res =await fetch('https://jsonplaceholder.typicode.com/posts')
//     return res.json()
// }

const getPost = async()=>{
    try {
        const res =await fetch('https://jsonplaceholder.typicode.com/posts')
        return res.json()
    }
    catch(err){
        throw new err('Failed to fetch posts')
    }
}

const PostPage = async() => {
    // const res =await fetch("https://jsonplaceholder.typicode.com/posts");
    // const posts = await res.json();
    const posts = await getPost();
    return (
        <div>
            <h2>Posts are comin soon {posts.length}</h2>
        </div>
    );
};

export default PostPage;