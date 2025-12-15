const app = require("express")();
const cors = require("cors");
const bodyParser = require("body-parser");

const port = process.env.PORT || 4800;

// Middleware
app.use(
  cors({
    origin: "*",
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

//--------------------Routes--------------------
app.use("/api", require("./routes/contactus"));
app.use("/api", require("./routes/packages"));
app.use("/api", require("./routes/cmspackage/index"));

app.post("/api/forward", async (req, res) => {
  // console.log(req.body, " request body from upsolve.in");
  const response = await fetch("https://upsolve.in/autoclarity/data_in", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req.body),
  });
  const data = await response.text();
  console.log(data, " response from upsolve.in");
  res.status(response.status).send(data);
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
