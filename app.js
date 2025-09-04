const express=require("express");

const app = express();
const path=require("path");
const ejsMate=require("ejs-mate");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static("public"));
app.engine("ejs", ejsMate);
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.get('/root', (req, res) => {
  res.render("root.ejs");
});
app.get('/home', (req, res) => {
  res.render("home.ejs");
});

app.get('/about', (req, res) => {
  res.render("about.ejs");
});
app.get('/education', (req, res) => {
  res.render("education.ejs");
});
app.get('/skill', (req, res) => {
  res.render("skill.ejs");
});
app.get('/project', (req, res) => {
  res.render("project.ejs");
});
app.get('/contact', (req, res) => {
  res.render("contact.ejs");
});

app.get('/', (req, res) => {
  res.send('Page not found')
});

app.listen(3000,()=>{
    console.log("serve is listening to the port 3000")
});