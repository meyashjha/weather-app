import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';

const looksLikeRealLocation = (value: string): boolean => {
  const normalized = value.trim();
  if (!normalized) return false;
  if (normalized.length < 2) return false;
  if (/^(n\/a|null|none|unknown|undefined)$/i.test(normalized)) return false;
  if (/^\d+$/.test(normalized)) return false;
  return /[a-zA-Z]/.test(normalized);
};

const dateString = z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Use YYYY-MM-DD' });

const locationField = z.string().trim().min(2, 'Too short').max(255, 'Too long');

const createWeatherSchema = z.object({
  location: locationField,
  start_date: dateString,
  end_date: dateString,
  temperature: z.coerce.number()
});

const updateWeatherSchema = z.object({
  location: locationField.optional(),
  start_date: dateString.optional(),
  end_date: dateString.optional(),
  temperature: z.coerce.number().optional()
});

const recordIdSchema = z.object({
  id: z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
    message: 'Invalid ID format'
  })
});

const querySchema = z.object({
  limit: z.coerce.number().int().min(1).max(1000).optional(),
  offset: z.coerce.number().int().min(0).optional(),
  location: locationField.optional(),
  start_date: dateString.optional(),
  end_date: dateString.optional()
});

const exportSchema = z.object({
  format: z.enum(['json', 'csv']).optional()
});

type ValidatorSource = 'body' | 'params' | 'query';
type ExtraCheck<T> = (data: T) => { path: string[]; message: string } | null;

const buildValidator = <T>(
  schema: z.ZodSchema<T>,
  source: ValidatorSource = 'body',
  extraCheck?: ExtraCheck<T>
) => (req: Request, res: Response, next: NextFunction) => {
  const target = req[source] || {};
  console.log(`Validating ${source}:`, JSON.stringify(target, null, 2));
  const result = schema.safeParse(target);
  
  if (!result.success) {
    console.log('Validation errors:', result.error.errors);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: result.error.errors.map(e => ({ path: e.path.join('.'), message: e.message }))
    });
  }

  if (extraCheck) {
    const err = extraCheck(result.data);
    if (err) {
      console.log('Extra check error:', err);
      return res.status(400).json({ success: false, message: 'Validation failed', errors: [err] });
    }
  }

  (req as any)[source] = result.data;
  return next();
};

interface DateFields {
  start_date?: string;
  end_date?: string;
}

interface LocationField {
  location?: string;
}

const checkDateOrder = (data: DateFields) => {
  if (!data.start_date || !data.end_date) return null;
  if (new Date(data.end_date) < new Date(data.start_date)) {
    return { path: ['end_date'], message: 'End date must be after start date' };
  }
  return null;
};

const checkLocation = (data: LocationField) => {
  if (!data.location) return null;
  if (!looksLikeRealLocation(data.location)) {
    return { path: ['location'], message: 'Location looks invalid' };
  }
  return null;
};

export const validateCreateWeatherRecord = buildValidator(
  createWeatherSchema,
  'body',
  (data) => checkDateOrder(data) || checkLocation(data)
);

export const validateUpdateWeatherRecord = [
  buildValidator(recordIdSchema, 'params'),
  buildValidator(updateWeatherSchema, 'body', (data) => checkDateOrder(data) || checkLocation(data))
];

export const validateRecordId = buildValidator(recordIdSchema, 'params');


export const validateExportFormat = buildValidator(exportSchema, 'query');
