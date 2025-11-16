import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DateControlsPanelProps {
  config: {
    enabled: boolean;
    format: 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'Month DD, YYYY';
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    fontSize: number;
  };
  onConfigChange: (config: any) => void;
}

export function DateControlsPanel({ config, onConfigChange }: DateControlsPanelProps) {
  const updateConfig = (updates: Partial<typeof config>) => {
    onConfigChange({ ...config, ...updates });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Date Display
        </Label>
        <Switch
          checked={config.enabled}
          onCheckedChange={(enabled) => updateConfig({ enabled })}
          data-testid="switch-date-enabled"
        />
      </div>

      {config.enabled && (
        <>
          {/* Date Format */}
          <div>
            <Label className="text-xs mb-2 block">Format</Label>
            <Select value={config.format} onValueChange={(value) => updateConfig({ format: value })}>
              <SelectTrigger data-testid="select-date-format">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                <SelectItem value="Month DD, YYYY">Month DD, YYYY</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Position */}
          <div>
            <Label className="text-xs mb-2 block">Position</Label>
            <Select value={config.position} onValueChange={(value) => updateConfig({ position: value })}>
              <SelectTrigger data-testid="select-date-position">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="top-left">Top Left</SelectItem>
                <SelectItem value="top-right">Top Right</SelectItem>
                <SelectItem value="bottom-left">Bottom Left</SelectItem>
                <SelectItem value="bottom-right">Bottom Right</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Font Size */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs">Size</Label>
              <span className="text-xs text-muted-foreground">{config.fontSize}px</span>
            </div>
            <Slider
              value={[config.fontSize]}
              onValueChange={(value) => updateConfig({ fontSize: value[0] })}
              min={10}
              max={32}
              step={1}
              data-testid="slider-date-font-size"
            />
          </div>
        </>
      )}
    </div>
  );
}
