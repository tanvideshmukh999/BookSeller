import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import  connectDB  from './config/db.js';
import path from 'path'
import { fileURLToPath } from 'url';
import userRouter from './routes/userRoutes.js';
import bookRouter from './routes/bookRoutes.js';
import cartRouter from './routes/cartRoutes.js';
import orderRouter from './routes/orderRoutes.js';


const app=express();
const port=4000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//MIDDLEWARE
app.use(cors({
    origin:(origin,callback)=>{
        const allowedOrigins=['https://bookseller-frontend-3my9.onrender.com','https://bookseller-admin.onrender.com'];
        if(!origin || allowedOrigins.includes(origin)){
            callback(null,true)
        }else{
            callback(new Error('Not allowed by CORS'))
        }
    },
    credentials:true,
}));
app.use(express.json());
app.use(express.urlencoded({extended : true}))

//DB
connectDB();

//ROUTES
app.use('/api/user' ,userRouter)
app.use('/uploads' ,express.static(path.join(__dirname,'uploads')))
app.use('/api/book',bookRouter);
app.use('/api/cart',cartRouter);
app.use('/api/order',orderRouter);

app.get('/' ,(req,res)=>{
    res.send("API WORKING")
})

app.listen(port ,()=>{
    console.log(`Server started on http://localhost:${port}`);
})