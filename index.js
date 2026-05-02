import express from 'express'


const app = express();
const port = 3000;

app.use(express.urlencoded({extended: true}));

app.get('/', (req, res) => {
  res.render('index.ejs', {posts: posts});
});


app.post('/submit', (req,res) => {

    let title = req.body.title;
    let content = req.body.post;

    posts.push({
        title: title,
        post: content,
    })

    res.render("index.ejs",{
        posts: posts ,
    });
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
    title: "First time in Rome",
    post: "dsfjkdsdhfnjkshfjkdhfkj"
}]