
const express=require('express');
const cookieParser=require('cookie-parser');
const cors=require('cors');
const app=express();
app.use(express.json());
app.use(cookieParser());
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "private, no-store");
  next();
});
const allowedOrigins = [process.env.FRONTEND_URL || "http://localhost:5173"];
app.get("/health", (req,res) => res.json({ok:true}));

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));
//reeuire all the routes here
const authRouter=require('./routes/auth.routes');
const interviewRouter=require('./routes/interview.routes');

//using all the routes here
app.use("/api/auth",authRouter)
app.use("/api/interview",interviewRouter)

module.exports=app;
