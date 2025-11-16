import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { PLATFORM_PRESETS, type PlatformPreset } from '@shared/schema';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface ExportPanelProps {
  canvasRef: React.RefObject<any>;
  selectedTemplate: PlatformPreset;
}

export function ExportPanel({ canvasRef, selectedTemplate }: ExportPanelProps) {
  const { toast } = useToast();
  const [quality, setQuality] = useState(90);
  const [isExporting, setIsExporting] = useState(false);
  const [exportPreset, setExportPreset] = useState<PlatformPreset>(selectedTemplate);

  const handleExport = async () => {
    if (!canvasRef.current) {
      toast({
        title: 'Error',
        description: 'Canvas not ready',
        variant: 'destructive',
      });
      return;
    }

    setIsExporting(true);
    try {
      const canvas = canvasRef.current;
      const dataURL = canvas.toDataURL({
        format: 'png',
        quality: quality / 100,
        multiplier: 1,
      });

      const link = document.createElement('a');
      link.download = `social-media-${exportPreset.platform}-${Date.now()}.png`;
      link.href = dataURL;
      link.click();

      toast({
        title: 'Export Successful',
        description: `Downloaded ${exportPreset.name} image`,
      });
    } catch (error) {
      toast({
        title: 'Export Failed',
        description: 'Could not export image',
        variant: 'destructive',
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Platform Selection */}
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3 block">
          Export Format
        </Label>
        <div className="space-y-2">
          {PLATFORM_PRESETS.map((preset) => (
            <Card
              key={preset.id}
              className={cn(
                'p-3 cursor-pointer hover-elevate active-elevate-2',
                exportPreset.id === preset.id && 'ring-2 ring-primary'
              )}
              onClick={() => setExportPreset(preset)}
              data-testid={`export-preset-${preset.id}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{preset.name}</p>
                  <p className="text-xs text-muted-foreground">{preset.label}</p>
                </div>
                {exportPreset.id === preset.id && (
                  <div className="w-2 h-2 rounded-full bg-primary" />
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quality Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label className="text-xs">Quality</Label>
          <span className="text-xs text-muted-foreground">{quality}%</span>
        </div>
        <Slider
          value={[quality]}
          onValueChange={(value) => setQuality(value[0])}
          min={50}
          max={100}
          step={5}
          data-testid="slider-export-quality"
        />
      </div>

      {/* Export Info */}
      <Card className="p-4 bg-muted/50">
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Dimensions:</span>
            <span className="font-medium">{exportPreset.width} × {exportPreset.height}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Format:</span>
            <span className="font-medium">PNG</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Quality:</span>
            <span className="font-medium">{quality}%</span>
          </div>
        </div>
      </Card>

      {/* Download Button */}
      <Button
        onClick={handleExport}
        disabled={isExporting}
        className="w-full"
        size="lg"
        data-testid="button-download"
      >
        {isExporting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Download className="w-4 h-4 mr-2" />
            Download Image
          </>
        )}
      </Button>
    </div>
  );
}
