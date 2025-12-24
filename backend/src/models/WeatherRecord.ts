import mongoose, { Schema, Document } from 'mongoose';

export interface IWeatherRecord extends Document {
  location: string;
  startDate: Date;
  endDate: Date;
  temperature: number;
  createdAt: Date;
  updatedAt: Date;
}

const weatherRecordSchema = new Schema<IWeatherRecord>(
  {
    location: {
      type: String,
      required: true,
      maxlength: 255,
      trim: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    temperature: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Index for common queries
weatherRecordSchema.index({ location: 1 });
weatherRecordSchema.index({ startDate: 1 });
weatherRecordSchema.index({ endDate: 1 });
weatherRecordSchema.index({ createdAt: -1 });

const WeatherRecord = mongoose.model<IWeatherRecord>('WeatherRecord', weatherRecordSchema);

export default WeatherRecord;
