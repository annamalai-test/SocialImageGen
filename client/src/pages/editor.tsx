import { useState, useRef, useEffect } from 'react';
import { Upload, Download, ZoomIn, ZoomOut, Type, Image as ImageIcon, Palette, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { PLATFORM_PRESETS, type PlatformPreset } from '@shared/schema';
import { CanvasEditor } from '@/components/editor/canvas-editor';
import { TemplateSelector } from '@/components/editor/template-selector';
import { ImageUploadPanel } from '@/components/editor/image-upload-panel';
import { TextControlsPanel } from '@/components/editor/text-controls-panel';
import { FooterCustomizationPanel } from '@/components/editor/footer-customization-panel';
import { DateControlsPanel } from '@/components/editor/date-controls-panel';
import { ExportPanel } from '@/components/editor/export-panel';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Editor() {
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<PlatformPreset>(PLATFORM_PRESETS[0]);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [logoImage, setLogoImage] = useState<string | null>(null);
  const [logoPosition, setLogoPosition] = useState<'top-left' | 'top-right'>('top-right');
  const [logoSize, setLogoSize] = useState(60);
  const [zoom, setZoom] = useState(100);
  const canvasRef = useRef<any>(null);

  const [textConfig, setTextConfig] = useState({
    content: 'Your Text Here',
    fontFamily: 'Inter',
    fontSize: 48,
    fontWeight: '600',
    fontStyle: 'normal' as 'normal' | 'italic',
    textAlign: 'center' as 'left' | 'center' | 'right' | 'justify',
    color: '#000000',
    lineHeight: 1.2,
    letterSpacing: 0,
  });

  const [footerConfig, setFooterConfig] = useState({
    enabled: true,
    websiteUrl: 'www.yourwebsite.com',
    socialIcons: [] as string[],
    iconSize: 24,
    fontSize: 14,
    layout: 'horizontal' as 'horizontal' | 'vertical',
  });

  const [dateConfig, setDateConfig] = useState({
    enabled: true,
    format: 'Month DD, YYYY' as 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'Month DD, YYYY',
    position: 'bottom-right' as 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right',
    fontSize: 14,
  });

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 25, 25));
  };

  const handleTemplateChange = (template: PlatformPreset) => {
    setSelectedTemplate(template);
    toast({
      title: 'Template Changed',
      description: `Switched to ${template.name} (${template.label})`,
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Left Sidebar - Controls */}
      <div className="w-80 border-r border-border bg-card flex flex-col">
        <div className="p-4 border-b border-card-border flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold">Design Editor</h2>
            <p className="text-xs text-muted-foreground">Create social media graphics</p>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            <Tabs defaultValue="template" className="w-full">
              <TabsList className="grid w-full grid-cols-4 gap-1">
                <TabsTrigger value="template" className="text-xs" data-testid="tab-template">
                  <Settings className="w-3 h-3 mr-1" />
                  Template
                </TabsTrigger>
                <TabsTrigger value="upload" className="text-xs" data-testid="tab-upload">
                  <Upload className="w-3 h-3 mr-1" />
                  Upload
                </TabsTrigger>
                <TabsTrigger value="text" className="text-xs" data-testid="tab-text">
                  <Type className="w-3 h-3 mr-1" />
                  Text
                </TabsTrigger>
                <TabsTrigger value="style" className="text-xs" data-testid="tab-style">
                  <Palette className="w-3 h-3 mr-1" />
                  Style
                </TabsTrigger>
              </TabsList>

              <TabsContent value="template" className="mt-4 space-y-4">
                <TemplateSelector
                  selectedTemplate={selectedTemplate}
                  onTemplateChange={handleTemplateChange}
                />
              </TabsContent>

              <TabsContent value="upload" className="mt-4 space-y-4">
                <ImageUploadPanel
                  backgroundImage={backgroundImage}
                  logoImage={logoImage}
                  logoPosition={logoPosition}
                  logoSize={logoSize}
                  onBackgroundImageChange={setBackgroundImage}
                  onLogoImageChange={setLogoImage}
                  onLogoPositionChange={setLogoPosition}
                  onLogoSizeChange={setLogoSize}
                />
              </TabsContent>

              <TabsContent value="text" className="mt-4 space-y-4">
                <TextControlsPanel
                  config={textConfig}
                  onConfigChange={setTextConfig}
                />
              </TabsContent>

              <TabsContent value="style" className="mt-4 space-y-4">
                <FooterCustomizationPanel
                  config={footerConfig}
                  onConfigChange={setFooterConfig}
                />
                <Separator />
                <DateControlsPanel
                  config={dateConfig}
                  onConfigChange={setDateConfig}
                />
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>

      {/* Center - Canvas Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <div className="h-14 border-b border-border bg-card px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold">Social Media Image Generator</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-3 py-1 bg-muted rounded-md">
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                onClick={handleZoomOut}
                disabled={zoom <= 25}
                data-testid="button-zoom-out"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-xs font-medium w-12 text-center" data-testid="text-zoom-level">
                {zoom}%
              </span>
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                onClick={handleZoomIn}
                disabled={zoom >= 200}
                data-testid="button-zoom-in"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
            <ThemeToggle />
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-auto bg-muted/30 p-8">
          <div className="flex items-center justify-center min-h-full">
            <CanvasEditor
              ref={canvasRef}
              template={selectedTemplate}
              backgroundImage={backgroundImage}
              logoImage={logoImage}
              logoPosition={logoPosition}
              logoSize={logoSize}
              textConfig={textConfig}
              footerConfig={footerConfig}
              dateConfig={dateConfig}
              zoom={zoom}
            />
          </div>
        </div>
      </div>

      {/* Right Sidebar - Export */}
      <div className="w-80 border-l border-border bg-card flex flex-col">
        <div className="p-4 border-b border-card-border">
          <h2 className="text-sm font-semibold">Export Settings</h2>
          <p className="text-xs text-muted-foreground">Download your design</p>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4">
            <ExportPanel
              canvasRef={canvasRef}
              selectedTemplate={selectedTemplate}
            />
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
