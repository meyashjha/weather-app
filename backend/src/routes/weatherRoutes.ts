import express, { Request, Response } from 'express';
import {
  validateCreateWeatherRecord,
  validateUpdateWeatherRecord,
  validateRecordId,
} from '../middleware/validators.js';
import WeatherRecord from '../models/WeatherRecord.js';

const router = express.Router();


router.post('/', validateCreateWeatherRecord, async (req: Request, res: Response) => {
  const {
    location,
    start_date,
    end_date,
    temperature
  } = req.body;

  try {
    const weatherRecord = await WeatherRecord.create({
      location,
      startDate: new Date(start_date),
      endDate: new Date(end_date),
      temperature: parseFloat(temperature)
    });

    res.status(201).json({
      success: true,
      message: 'Weather record created successfully',
      data: weatherRecord
    });
  } catch (error: any) {
    console.error('Error creating weather record:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating weather record',
      error: error.message
    });
  }
});


router.get('/', async (req: Request, res: Response) => {
  try {
    const weatherRecords = await WeatherRecord.find({})
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: weatherRecords,
    });
  } catch (error: any) {
    console.error('Error fetching weather records:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching weather records',
    });
  }
});


router.get('/:id', validateRecordId, async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const weatherRecord = await WeatherRecord.findById(id);

    if (!weatherRecord) {
      return res.status(404).json({
        success: false,
        message: 'Weather record not found'
      });
    }

    res.status(200).json({
      success: true,
      data: weatherRecord
    });
  } catch (error: any) {
    console.error('Error fetching weather record:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching weather record',
      error: error.message
    });
  }
});

router.put('/:id', validateUpdateWeatherRecord, async (req: Request, res: Response) => {
  const { id } = req.params;
  const {
    location,
    start_date,
    end_date,
    temperature
  } = req.body;

  try {
    // Check if record exists
    const existingRecord = await WeatherRecord.findById(id);

    if (!existingRecord) {
      return res.status(404).json({
        success: false,
        message: 'Weather record not found'
      });
    }

    // Build update data object with only provided fields
    const updateData: Record<string, any> = {};
    if (location !== undefined) updateData.location = location;
    if (start_date !== undefined) updateData.startDate = new Date(start_date);
    if (end_date !== undefined) updateData.endDate = new Date(end_date);
    if (temperature !== undefined) updateData.temperature = parseFloat(temperature);

    const updatedRecord = await WeatherRecord.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Weather record updated successfully',
      data: updatedRecord
    });
  } catch (error: any) {
    console.error('Error updating weather record:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating weather record',
      error: error.message
    });
  }
});



router.delete('/:id', validateRecordId, async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const deletedRecord = await WeatherRecord.findByIdAndDelete(id);

    if (!deletedRecord) {
      return res.status(404).json({
        success: false,
        message: 'Weather record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Weather record deleted successfully',
      data: deletedRecord
    });
  } catch (error: any) {
    console.error('Error deleting weather record:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting weather record',
      error: error.message
    });
  }
});

export default router;
