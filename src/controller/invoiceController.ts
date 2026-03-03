import { Request, Response} from 'express';
import { processInvoice } from '../service/invoiceService';

const processInvoiceController = async (req: Request, res:Response) => {
    // const file = req.file;

    try {

    if (!req.file) {
        return res.status(400).json({message:'No file uploaded.'});
    }
    
    const result = await processInvoice(req.file.buffer);

    return res.status(200).json(result);

    } catch (error) {
        console.error('Error processing invoice:', error);
        return res.status(500).json({message:'Error processing invoice.'});
    }
};

export { processInvoiceController };