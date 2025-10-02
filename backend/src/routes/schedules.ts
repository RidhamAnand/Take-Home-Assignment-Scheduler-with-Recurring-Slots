import { Router } from 'express';
import { ScheduleService } from '../services/scheduleService';
import { createScheduleSchema, updateScheduleSchema } from '../validation';

const router = Router();
const scheduleService = new ScheduleService();

// GET /api/schedules?start_date=2025-09-01&end_date=2025-09-07
router.get('/', async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    if (!start_date || !end_date) {
      console.error('Missing query params:', req.query);
      return res.status(400).json({
        success: false,
        error: 'start_date and end_date are required'
      });
    }
    try {
      const schedules = await scheduleService.getSchedulesForDateRange(
        start_date as string,
        end_date as string
      );
      res.json({ success: true, data: schedules });
    } catch (dbError) {
      console.error('DB error in getSchedulesForDateRange:', dbError);
      res.status(500).json({
        success: false,
        error: dbError instanceof Error ? dbError.message : 'Internal server error'
      });
    }
  } catch (error) {
    console.error('Unknown error in GET /api/schedules:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
});

// POST /api/schedules
router.post('/', async (req, res) => {
  try {
    try {
      const scheduleData = createScheduleSchema.parse(req.body);
      const schedule = await scheduleService.createSchedule(scheduleData);
      res.status(201).json({ success: true, data: schedule });
    } catch (validationOrDbError) {
      console.error('Error in POST /api/schedules:', validationOrDbError, req.body);
      res.status(400).json({
        success: false,
        error: validationOrDbError instanceof Error ? validationOrDbError.message : 'Internal server error'
      });
    }
  } catch (error) {
    console.error('Unknown error in POST /api/schedules:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
});

// PUT /api/schedules/:id
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updateData = updateScheduleSchema.parse(req.body);
    
    const schedule = await scheduleService.updateSchedule(id, updateData);
    
    res.json({ success: true, data: schedule });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
});

// DELETE /api/schedules/:id
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await scheduleService.deleteSchedule(id);
    
    res.json({ success: true, message: 'Schedule deleted successfully' });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
});

export default router;