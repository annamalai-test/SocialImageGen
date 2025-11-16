import { PLATFORM_PRESETS, type PlatformPreset } from '@shared/schema';
import { Card } from '@/components/ui/card';
import { SiFacebook, SiInstagram, SiLinkedin } from 'react-icons/si';
import { FaXTwitter } from 'react-icons/fa6';
import { cn } from '@/lib/utils';

interface TemplateSelectorProps {
  selectedTemplate: PlatformPreset;
  onTemplateChange: (template: PlatformPreset) => void;
}

export function TemplateSelector({ selectedTemplate, onTemplateChange }: TemplateSelectorProps) {
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram-post':
      case 'instagram-story':
        return <SiInstagram className="w-4 h-4" />;
      case 'facebook-post':
        return <SiFacebook className="w-4 h-4" />;
      case 'twitter-post':
        return <FaXTwitter className="w-4 h-4" />;
      case 'linkedin-post':
        return <SiLinkedin className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="mb-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Platform Templates
        </h3>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {PLATFORM_PRESETS.map((preset) => (
          <Card
            key={preset.id}
            className={cn(
              'p-3 cursor-pointer transition-all hover-elevate active-elevate-2',
              selectedTemplate.id === preset.id && 'ring-2 ring-primary'
            )}
            onClick={() => onTemplateChange(preset)}
            data-testid={`template-${preset.id}`}
          >
            <div className="aspect-square bg-muted rounded-md mb-2 flex items-center justify-center relative overflow-hidden">
              <div
                className="absolute inset-0 border-2 border-border/50"
                style={{
                  aspectRatio: `${preset.width}/${preset.height}`,
                  width: preset.width > preset.height ? '100%' : 'auto',
                  height: preset.width > preset.height ? 'auto' : '100%',
                }}
              />
              <div className="text-muted-foreground/30">
                {getPlatformIcon(preset.platform)}
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-xs font-medium">
                {getPlatformIcon(preset.platform)}
                <span className="truncate">{preset.name}</span>
              </div>
              <p className="text-xs text-muted-foreground">{preset.label}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
