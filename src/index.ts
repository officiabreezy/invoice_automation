import express from 'express';
// import dotenv from 'dotenv';
import cors from 'cors';
import invoiceRoutes from './routes/invoiceRoute';

// dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/invoice", invoiceRoutes);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
