import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { SiFacebook, SiInstagram, SiLinkedin, SiYoutube } from 'react-icons/si';
import { FaXTwitter } from 'react-icons/fa6';

interface FooterCustomizationPanelProps {
  config: {
    enabled: boolean;
    websiteUrl: string;
    socialIcons: string[];
    iconSize: number;
    fontSize: number;
    layout: 'horizontal' | 'vertical';
  };
  onConfigChange: (config: any) => void;
}

const SOCIAL_ICONS = [
  { id: 'facebook', label: 'Facebook', icon: SiFacebook },
  { id: 'twitter', label: 'Twitter', icon: FaXTwitter },
  { id: 'instagram', label: 'Instagram', icon: SiInstagram },
  { id: 'linkedin', label: 'LinkedIn', icon: SiLinkedin },
  { id: 'youtube', label: 'YouTube', icon: SiYoutube },
];

export function FooterCustomizationPanel({ config, onConfigChange }: FooterCustomizationPanelProps) {
  const updateConfig = (updates: Partial<typeof config>) => {
    onConfigChange({ ...config, ...updates });
  };

  const toggleSocialIcon = (iconId: string) => {
    const newIcons = config.socialIcons.includes(iconId)
      ? config.socialIcons.filter((id) => id !== iconId)
      : [...config.socialIcons, iconId];
    updateConfig({ socialIcons: newIcons });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Footer
        </Label>
        <Switch
          checked={config.enabled}
          onCheckedChange={(enabled) => updateConfig({ enabled })}
          data-testid="switch-footer-enabled"
        />
      </div>

      {config.enabled && (
        <>
          {/* Website URL */}
          <div>
            <Label className="text-xs mb-2 block">Website URL</Label>
            <Input
              value={config.websiteUrl}
              onChange={(e) => updateConfig({ websiteUrl: e.target.value })}
              placeholder="www.yourwebsite.com"
              className="h-9 text-sm"
              data-testid="input-website-url"
            />
          </div>

          {/* Social Icons */}
          <div>
            <Label className="text-xs mb-2 block">Social Icons</Label>
            <div className="space-y-2">
              {SOCIAL_ICONS.map(({ id, label, icon: Icon }) => (
                <div key={id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`social-${id}`}
                    checked={config.socialIcons.includes(id)}
                    onCheckedChange={() => toggleSocialIcon(id)}
                    data-testid={`checkbox-social-${id}`}
                  />
                  <Label
                    htmlFor={`social-${id}`}
                    className="text-sm cursor-pointer flex items-center gap-2"
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Icon Size */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs">Icon Size</Label>
              <span className="text-xs text-muted-foreground">{config.iconSize}px</span>
            </div>
            <Slider
              value={[config.iconSize]}
              onValueChange={(value) => updateConfig({ iconSize: value[0] })}
              min={16}
              max={48}
              step={2}
              data-testid="slider-icon-size"
            />
          </div>

          {/* Font Size */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs">Text Size</Label>
              <span className="text-xs text-muted-foreground">{config.fontSize}px</span>
            </div>
            <Slider
              value={[config.fontSize]}
              onValueChange={(value) => updateConfig({ fontSize: value[0] })}
              min={10}
              max={24}
              step={1}
              data-testid="slider-footer-font-size"
            />
          </div>

          {/* Layout */}
          <div>
            <Label className="text-xs mb-2 block">Layout</Label>
            <RadioGroup
              value={config.layout}
              onValueChange={(value) => updateConfig({ layout: value as 'horizontal' | 'vertical' })}
            >
              <div className="flex gap-2">
                <div className="flex items-center space-x-2 flex-1">
                  <RadioGroupItem value="horizontal" id="layout-horizontal" data-testid="radio-layout-horizontal" />
                  <Label htmlFor="layout-horizontal" className="text-xs cursor-pointer">Horizontal</Label>
                </div>
                <div className="flex items-center space-x-2 flex-1">
                  <RadioGroupItem value="vertical" id="layout-vertical" data-testid="radio-layout-vertical" />
                  <Label htmlFor="layout-vertical" className="text-xs cursor-pointer">Vertical</Label>
                </div>
              </div>
            </RadioGroup>
          </div>
        </>
      )}
    </div>
  );
}
