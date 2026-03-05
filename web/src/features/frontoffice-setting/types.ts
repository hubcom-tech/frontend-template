import { z } from 'zod';
import { PopupSchema, SlideSchema, BlogsSettingSchema, HomeSchema, FrontOfficeSchema } from './schemas';

export type Popup = z.infer<typeof PopupSchema>;
export type Slide = z.infer<typeof SlideSchema>;
export type BlogsSetting = z.infer<typeof BlogsSettingSchema>;
export type Home = z.infer<typeof HomeSchema>;
export type FrontOffice = z.infer<typeof FrontOfficeSchema>;
