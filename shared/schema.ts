import { z } from "zod";

// Canvas element types
export const canvasElementSchema = z.object({
  id: z.string(),
  type: z.enum(['text', 'image', 'logo', 'footer', 'date']),
  content: z.string().optional(),
  position: z.object({
    x: z.number(),
    y: z.number(),
  }),
  size: z.object({
    width: z.number(),
    height: z.number(),
  }).optional(),
  rotation: z.number().default(0),
  styles: z.object({
    fontFamily: z.string().optional(),
    fontSize: z.number().optional(),
    fontWeight: z.string().optional(),
    fontStyle: z.string().optional(),
    textAlign: z.string().optional(),
    color: z.string().optional(),
    lineHeight: z.number().optional(),
    letterSpacing: z.number().optional(),
  }).optional(),
  imageUrl: z.string().optional(),
  zIndex: z.number().default(0),
});

// Social media platform presets
export const platformPresetSchema = z.object({
  id: z.string(),
  name: z.string(),
  platform: z.enum(['instagram-post', 'instagram-story', 'facebook-post', 'twitter-post', 'linkedin-post', 'custom']),
  width: z.number(),
  height: z.number(),
  label: z.string(),
});

// Template configuration
export const templateSchema = z.object({
  id: z.string(),
  name: z.string(),
  platform: z.string(),
  width: z.number(),
  height: z.number(),
  backgroundColor: z.string(),
  elements: z.array(canvasElementSchema),
});

// Project/Design configuration
export const designConfigSchema = z.object({
  template: platformPresetSchema,
  backgroundImage: z.string().optional(),
  backgroundColor: z.string().default('#ffffff'),
  logo: z.object({
    url: z.string().optional(),
    position: z.enum(['top-left', 'top-right']),
    size: z.number().default(60),
  }).optional(),
  text: z.object({
    content: z.string(),
    fontFamily: z.string().default('Inter'),
    fontSize: z.number().default(48),
    fontWeight: z.string().default('600'),
    fontStyle: z.enum(['normal', 'italic']).default('normal'),
    textAlign: z.enum(['left', 'center', 'right', 'justify']).default('center'),
    color: z.string().default('#000000'),
    lineHeight: z.number().default(1.2),
    letterSpacing: z.number().default(0),
    position: z.object({
      x: z.number(),
      y: z.number(),
    }),
  }),
  footer: z.object({
    enabled: z.boolean().default(true),
    websiteUrl: z.string().default(''),
    socialIcons: z.array(z.enum(['facebook', 'twitter', 'instagram', 'linkedin', 'youtube'])).default([]),
    iconSize: z.number().default(24),
    fontSize: z.number().default(14),
    layout: z.enum(['horizontal', 'vertical']).default('horizontal'),
  }).optional(),
  date: z.object({
    enabled: z.boolean().default(true),
    format: z.enum(['MM/DD/YYYY', 'DD/MM/YYYY', 'Month DD, YYYY']).default('Month DD, YYYY'),
    position: z.enum(['top-left', 'top-right', 'bottom-left', 'bottom-right']).default('bottom-right'),
    fontSize: z.number().default(14),
  }).optional(),
  elements: z.array(canvasElementSchema).default([]),
});

// Export request
export const exportRequestSchema = z.object({
  platform: z.string(),
  width: z.number(),
  height: z.number(),
  format: z.enum(['png', 'jpg']).default('png'),
  quality: z.number().min(0).max(100).default(90),
  canvasData: z.string(), // JSON stringified canvas data
});

// Types
export type CanvasElement = z.infer<typeof canvasElementSchema>;
export type PlatformPreset = z.infer<typeof platformPresetSchema>;
export type Template = z.infer<typeof templateSchema>;
export type DesignConfig = z.infer<typeof designConfigSchema>;
export type ExportRequest = z.infer<typeof exportRequestSchema>;

// Platform presets data
export const PLATFORM_PRESETS: PlatformPreset[] = [
  {
    id: 'instagram-post',
    name: 'Instagram Post',
    platform: 'instagram-post',
    width: 1080,
    height: 1080,
    label: '1080×1080',
  },
  {
    id: 'instagram-story',
    name: 'Instagram Story',
    platform: 'instagram-story',
    width: 1080,
    height: 1920,
    label: '1080×1920',
  },
  {
    id: 'facebook-post',
    name: 'Facebook Post',
    platform: 'facebook-post',
    width: 1200,
    height: 630,
    label: '1200×630',
  },
  {
    id: 'twitter-post',
    name: 'Twitter Post',
    platform: 'twitter-post',
    width: 1200,
    height: 675,
    label: '1200×675',
  },
  {
    id: 'linkedin-post',
    name: 'LinkedIn Post',
    platform: 'linkedin-post',
    width: 1200,
    height: 627,
    label: '1200×627',
  },
];

// Available fonts
export const AVAILABLE_FONTS = [
  'Inter',
  'Roboto',
  'Open Sans',
  'Montserrat',
  'Poppins',
  'Playfair Display',
  'Lora',
  'Merriweather',
  'Source Serif 4',
  'DM Sans',
];
