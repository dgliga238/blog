import express from 'express'


const app = express();
const port = 3000;

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.get('/', (req, res) => {
  res.render('index.ejs', {posts: posts});
});


app.post('/submit', (req,res) => {

    let title2 = req.body.title1;
    let content2 = req.body.post1;

    let newPost = {
        id: posts.length + 1,
        title3: title2,
        post3: content2, 
    }
    posts.push(newPost);

    res.redirect("/");
});

app.get("/post/:id", (req, res) => {
    const postId = Number(req.params.id);
    const foundPost = posts.find(p => p.id === postId);

    res.render('newPost.ejs', {post:foundPost});
});

app.get("/edit/:id", (req,res) => {
    const postId = Number(req.params.id);
    const foundPost = posts.find(p => p.id === postId);

    res.render('edit.ejs', {post:foundPost});
});

app.post("/edit/:id", (req, res) => {
    const postId = Number(req.params.id);
    const post = posts.find(p => p.id === postId);

    post.title3 = req.body.title1;
    post.post3 = req.body.post1;

    res.redirect ("/");
});

app.post("/delete/:id", (req, res) => {
    const postId = Number(req.params.id);
    const post = posts.find(p => p.id === postId);

    post.title3 = "";
    post.post3 = "";

    res.redirect ("/");
});

app.put('/modify', (req, res) => {
    res.send("Change something");
});

app.delete('/delete', (req,res) => {
    res.send("Delete the post");
})

app.listen(3000, () => {
  console.log(`Server is running on port: ${port}`);
})

const posts =[{
    id: 1,
    title3: "First time in Rome",
    post3: "dsfjkdsdhfnjkshfjkdhfkj"
}]