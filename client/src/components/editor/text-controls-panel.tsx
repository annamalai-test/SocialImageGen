import { HexColorPicker } from 'react-colorful';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { AlignLeft, AlignCenter, AlignRight, AlignJustify, Bold, Italic } from 'lucide-react';
import { AVAILABLE_FONTS } from '@shared/schema';
import { cn } from '@/lib/utils';

interface TextControlsPanelProps {
  config: {
    content: string;
    fontFamily: string;
    fontSize: number;
    fontWeight: string;
    fontStyle: 'normal' | 'italic';
    textAlign: 'left' | 'center' | 'right' | 'justify';
    color: string;
    lineHeight: number;
    letterSpacing: number;
  };
  onConfigChange: (config: any) => void;
}

export function TextControlsPanel({ config, onConfigChange }: TextControlsPanelProps) {
  const updateConfig = (updates: Partial<typeof config>) => {
    onConfigChange({ ...config, ...updates });
  };

  return (
    <div className="space-y-4">
      {/* Text Content */}
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2 block">
          Text Content
        </Label>
        <Textarea
          value={config.content}
          onChange={(e) => updateConfig({ content: e.target.value })}
          placeholder="Enter your text here..."
          className="min-h-24 resize-none"
          data-testid="input-text-content"
        />
      </div>

      {/* Font Family */}
      <div>
        <Label className="text-xs mb-2 block">Font</Label>
        <Select value={config.fontFamily} onValueChange={(value) => updateConfig({ fontFamily: value })}>
          <SelectTrigger data-testid="select-font-family">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AVAILABLE_FONTS.map((font) => (
              <SelectItem key={font} value={font} style={{ fontFamily: font }}>
                {font}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Font Size */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label className="text-xs">Size</Label>
          <Input
            type="number"
            value={config.fontSize}
            onChange={(e) => updateConfig({ fontSize: parseInt(e.target.value) || 12 })}
            className="w-16 h-7 text-xs"
            min={12}
            max={120}
            data-testid="input-font-size"
          />
        </div>
        <Slider
          value={[config.fontSize]}
          onValueChange={(value) => updateConfig({ fontSize: value[0] })}
          min={12}
          max={120}
          step={1}
          data-testid="slider-font-size"
        />
      </div>

      {/* Font Style Toggles */}
      <div>
        <Label className="text-xs mb-2 block">Style</Label>
        <div className="flex gap-2">
          <Button
            variant={config.fontWeight === '700' ? 'default' : 'outline'}
            size="sm"
            className="flex-1"
            onClick={() => updateConfig({ fontWeight: config.fontWeight === '700' ? '400' : '700' })}
            data-testid="button-font-bold"
          >
            <Bold className="w-4 h-4 mr-1" />
            Bold
          </Button>
          <Button
            variant={config.fontStyle === 'italic' ? 'default' : 'outline'}
            size="sm"
            className="flex-1"
            onClick={() => updateConfig({ fontStyle: config.fontStyle === 'italic' ? 'normal' : 'italic' })}
            data-testid="button-font-italic"
          >
            <Italic className="w-4 h-4 mr-1" />
            Italic
          </Button>
        </div>
      </div>

      {/* Text Alignment */}
      <div>
        <Label className="text-xs mb-2 block">Alignment</Label>
        <div className="grid grid-cols-4 gap-2">
          {[
            { value: 'left', icon: AlignLeft },
            { value: 'center', icon: AlignCenter },
            { value: 'right', icon: AlignRight },
            { value: 'justify', icon: AlignJustify },
          ].map(({ value, icon: Icon }) => (
            <Button
              key={value}
              variant={config.textAlign === value ? 'default' : 'outline'}
              size="sm"
              onClick={() => updateConfig({ textAlign: value as any })}
              data-testid={`button-align-${value}`}
            >
              <Icon className="w-4 h-4" />
            </Button>
          ))}
        </div>
      </div>

      {/* Color Picker */}
      <div>
        <Label className="text-xs mb-2 block">Color</Label>
        <div className="flex gap-2">
          <Input
            type="text"
            value={config.color}
            onChange={(e) => updateConfig({ color: e.target.value })}
            className="flex-1 h-9 font-mono text-xs"
            data-testid="input-text-color"
          />
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="w-16 h-9 p-1"
                data-testid="button-color-picker"
              >
                <div
                  className="w-full h-full rounded"
                  style={{ backgroundColor: config.color }}
                />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-3">
              <HexColorPicker color={config.color} onChange={(color) => updateConfig({ color })} />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Line Height */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label className="text-xs">Line Height</Label>
          <span className="text-xs text-muted-foreground">{config.lineHeight.toFixed(1)}</span>
        </div>
        <Slider
          value={[config.lineHeight]}
          onValueChange={(value) => updateConfig({ lineHeight: value[0] })}
          min={0.8}
          max={3}
          step={0.1}
          data-testid="slider-line-height"
        />
      </div>

      {/* Letter Spacing */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label className="text-xs">Letter Spacing</Label>
          <span className="text-xs text-muted-foreground">{config.letterSpacing}px</span>
        </div>
        <Slider
          value={[config.letterSpacing]}
          onValueChange={(value) => updateConfig({ letterSpacing: value[0] })}
          min={-5}
          max={20}
          step={0.5}
          data-testid="slider-letter-spacing"
        />
      </div>
    </div>
  );
}
