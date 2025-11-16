# Social Media Image Generator - Design Guidelines

## Design Approach

**System-Based with Editor Pattern Inspiration**
Drawing from Canva and Figma's editor interfaces, prioritizing clarity, efficiency, and intuitive controls. The application is a professional creative tool requiring precision and usability over decorative elements.

## Layout Architecture

### Primary Layout Structure
**Split-Panel Editor Interface:**
- Left sidebar (320px fixed): Template selection, asset uploads, styling controls
- Center canvas area (flexible, min 800px): Live preview with zoom controls
- Right properties panel (280px fixed, collapsible): Active element properties

### Canvas Area
- Centered artboard with drop shadow for depth
- Zoom controls (25%, 50%, 75%, 100%, 150%, 200%) in top-right of canvas
- Grid overlay toggle for alignment assistance
- Infinite canvas background with subtle dot pattern
- Ruler guides along top and left edges showing pixel measurements

### Control Panels Organization
**Left Sidebar Sections (vertical scroll):**
1. Template selector with thumbnail previews (grid, 2 columns)
2. Upload section (image and logo) with drag-drop zones
3. Text controls (collapsible accordion sections)
4. Footer customization
5. Export presets

**Right Panel (Context-sensitive):**
- Shows properties only when element is selected
- Transform controls (position X/Y, size, rotation)
- Layer order controls (bring forward, send backward)
- Quick-access styling for selected element

## Typography System

### Font Stack
- **Primary Interface:** Inter (via Google Fonts CDN) - clean, professional UI font
- **Headings:** Inter SemiBold 600
- **Body:** Inter Regular 400
- **Labels:** Inter Medium 500

### Type Scale
- Panel headers: text-sm font-semibold uppercase tracking-wide
- Control labels: text-xs font-medium
- Input text: text-sm
- Button text: text-sm font-medium
- Canvas text (user-controlled): Offer 8-10 popular web fonts via Google Fonts

## Spacing System

**Tailwind Units: 2, 3, 4, 6, 8, 12**
- Component padding: p-4
- Section spacing: space-y-6
- Panel margins: p-6
- Tight spacing (related items): space-y-2
- Button padding: px-4 py-2
- Input padding: px-3 py-2

## Component Library

### Navigation & Header
- Top bar (h-14) spanning full width
- Logo/app name on left
- Center: Current project name (editable inline)
- Right: Account menu, help icon, share button

### Template Selection
- Grid of thumbnail cards (2 columns in sidebar)
- Each card: 140x140px preview, platform label, dimensions text
- Active template: highlighted border treatment
- Platform icons (Instagram, Facebook, Twitter, LinkedIn) with dimension badges

### Upload Zones
**Image Upload:**
- Large drag-drop area with dashed border
- "Upload Image" button centered
- Thumbnail preview strip below when images added
- Delete and replace options on hover

**Logo Upload:**
- Smaller square upload zone
- Position toggle buttons (top-left / top-right)
- Logo size slider (20px - 120px)

### Text Controls (Accordion Sections)
**Typography Panel:**
- Font dropdown (searchable)
- Size slider (12px - 120px) with number input
- Style toggles: Bold, Italic, Underline (button group)
- Alignment buttons: Left, Center, Right, Justify
- Line height slider
- Letter spacing slider

**Color Picker:**
- Hex input field
- Quick color swatches (8 common colors)
- Full spectrum color picker (expandable)

### Footer Customization
- Social icon checkboxes (Facebook, Twitter, Instagram, LinkedIn, YouTube)
- Website URL input field
- Footer text size slider
- Icon size slider
- Layout toggle: Horizontal / Vertical

### Date Display
- Toggle on/off
- Date format dropdown (MM/DD/YYYY, DD/MM/YYYY, Month DD, YYYY)
- Position selector: Top-left, Top-right, Bottom-left, Bottom-right
- Font size slider

### Canvas Preview
**Interactive Elements:**
- All elements draggable with visible bounding boxes when selected
- Corner resize handles on images and text boxes
- Rotation handle on top of selection
- Right-click context menu: Duplicate, Delete, Lock, Copy style
- Multi-select with Shift+click
- Alignment guides (snap-to) appear during dragging

**Toolbar Above Canvas:**
- Undo/Redo buttons
- Add text button
- Add shape button (optional decorative elements)
- Layer panel toggle
- Grid toggle
- Export button (primary CTA)

### Export Section
**Platform Presets (Radio Cards):**
- Instagram Post (1080x1080)
- Instagram Story (1080x1920)
- Facebook Post (1200x630)
- Twitter Post (1200x675)
- LinkedIn Post (1200x627)
- Custom dimensions (manual input)

**Export Options:**
- Format: PNG (high quality default)
- Quality slider for file size optimization
- Download button (primary, large)
- Share buttons: Direct to social platforms

### Form Inputs
- Consistent input styling: rounded corners, clear focus states
- Sliders with value display beside
- Dropdowns with search capability for long lists
- Toggle switches for binary options
- Number inputs with increment/decrement arrows

### Buttons
- Primary: Solid treatment for main actions (Export, Download)
- Secondary: Outlined for alternative actions (Cancel, Reset)
- Icon buttons: Toolbar actions, small square touch targets (h-8 w-8)
- Icon-text combo: Upload, Add text buttons

## Interactions

### Editor Behaviors
- Real-time preview updates as user types or adjusts controls
- Smooth transitions for panel expansions (200ms)
- Loading spinner overlay during export generation
- Success notification on download complete
- Autosave indicator (small text in header)

### Canvas Controls
- Zoom with mouse wheel (hold Ctrl/Cmd)
- Pan canvas by holding spacebar + drag
- Double-click text to edit inline
- Escape key to deselect all

## Accessibility
- Keyboard shortcuts displayed in help panel
- Tab navigation through all controls
- ARIA labels on icon-only buttons
- Focus indicators on all interactive elements
- Sufficient contrast in all text

## Responsive Considerations
**Desktop-First Tool (Minimum 1280px width recommended)**
- Tablet (768px-1024px): Collapse right panel by default, show on selection
- Mobile: Not primary target, but provide view-only preview with "Edit on desktop" message

This design creates a professional, efficient workspace that balances power-user features with approachability for quick social media content creation.