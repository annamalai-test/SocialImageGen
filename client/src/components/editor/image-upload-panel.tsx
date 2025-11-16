import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, X, MoveHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';

interface ImageUploadPanelProps {
  backgroundImage: string | null;
  logoImage: string | null;
  logoPosition: 'top-left' | 'top-right';
  logoSize: number;
  onBackgroundImageChange: (url: string | null) => void;
  onLogoImageChange: (url: string | null) => void;
  onLogoPositionChange: (position: 'top-left' | 'top-right') => void;
  onLogoSizeChange: (size: number) => void;
}

export function ImageUploadPanel({
  backgroundImage,
  logoImage,
  logoPosition,
  logoSize,
  onBackgroundImageChange,
  onLogoImageChange,
  onLogoPositionChange,
  onLogoSizeChange,
}: ImageUploadPanelProps) {
  const { toast } = useToast();

  const onBackgroundDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onBackgroundImageChange(reader.result as string);
        toast({
          title: 'Background Image Uploaded',
          description: file.name,
        });
      };
      reader.readAsDataURL(file);
    }
  }, [onBackgroundImageChange, toast]);

  const onLogoDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onLogoImageChange(reader.result as string);
        toast({
          title: 'Logo Uploaded',
          description: file.name,
        });
      };
      reader.readAsDataURL(file);
    }
  }, [onLogoImageChange, toast]);

  const {
    getRootProps: getBackgroundRootProps,
    getInputProps: getBackgroundInputProps,
    isDragActive: isBackgroundDragActive,
  } = useDropzone({
    onDrop: onBackgroundDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'] },
    multiple: false,
  });

  const {
    getRootProps: getLogoRootProps,
    getInputProps: getLogoInputProps,
    isDragActive: isLogoDragActive,
  } = useDropzone({
    onDrop: onLogoDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'] },
    multiple: false,
  });

  return (
    <div className="space-y-6">
      {/* Background Image Upload */}
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3 block">
          Background Image
        </Label>
        {backgroundImage ? (
          <Card className="p-3 space-y-3">
            <div className="relative aspect-video rounded-md overflow-hidden bg-muted">
              <img
                src={backgroundImage}
                alt="Background preview"
                className="w-full h-full object-cover"
              />
              <Button
                size="icon"
                variant="destructive"
                className="absolute top-2 right-2 h-7 w-7"
                onClick={() => onBackgroundImageChange(null)}
                data-testid="button-remove-background"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => document.getElementById('background-input')?.click()}
              data-testid="button-replace-background"
            >
              Replace Image
            </Button>
            <input
              id="background-input"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = () => onBackgroundImageChange(reader.result as string);
                  reader.readAsDataURL(file);
                }
              }}
            />
          </Card>
        ) : (
          <Card
            {...getBackgroundRootProps()}
            className={`p-6 border-2 border-dashed cursor-pointer hover-elevate active-elevate-2 ${
              isBackgroundDragActive ? 'border-primary bg-primary/5' : 'border-border'
            }`}
            data-testid="dropzone-background"
          >
            <input {...getBackgroundInputProps()} />
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Upload className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Upload Background</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {isBackgroundDragActive ? 'Drop image here' : 'Drag & drop or click'}
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Logo Upload */}
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3 block">
          Logo
        </Label>
        {logoImage ? (
          <Card className="p-3 space-y-3">
            <div className="relative w-24 h-24 rounded-md overflow-hidden bg-muted mx-auto">
              <img
                src={logoImage}
                alt="Logo preview"
                className="w-full h-full object-contain"
              />
              <Button
                size="icon"
                variant="destructive"
                className="absolute top-1 right-1 h-6 w-6"
                onClick={() => onLogoImageChange(null)}
                data-testid="button-remove-logo"
              >
                <X className="w-3 h-3" />
              </Button>
            </div>

            <div className="space-y-3">
              <div>
                <Label className="text-xs mb-2 block">Position</Label>
                <RadioGroup
                  value={logoPosition}
                  onValueChange={(value) => onLogoPositionChange(value as 'top-left' | 'top-right')}
                >
                  <div className="flex gap-2">
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="top-left" id="pos-left" data-testid="radio-logo-top-left" />
                      <Label htmlFor="pos-left" className="text-xs cursor-pointer">Top Left</Label>
                    </div>
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="top-right" id="pos-right" data-testid="radio-logo-top-right" />
                      <Label htmlFor="pos-right" className="text-xs cursor-pointer">Top Right</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-xs">Size</Label>
                  <span className="text-xs text-muted-foreground">{logoSize}px</span>
                </div>
                <Slider
                  value={[logoSize]}
                  onValueChange={(value) => onLogoSizeChange(value[0])}
                  min={20}
                  max={120}
                  step={5}
                  data-testid="slider-logo-size"
                />
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => document.getElementById('logo-input')?.click()}
              data-testid="button-replace-logo"
            >
              Replace Logo
            </Button>
            <input
              id="logo-input"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = () => onLogoImageChange(reader.result as string);
                  reader.readAsDataURL(file);
                }
              }}
            />
          </Card>
        ) : (
          <Card
            {...getLogoRootProps()}
            className={`p-6 border-2 border-dashed cursor-pointer hover-elevate active-elevate-2 ${
              isLogoDragActive ? 'border-primary bg-primary/5' : 'border-border'
            }`}
            data-testid="dropzone-logo"
          >
            <input {...getLogoInputProps()} />
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">Upload Logo</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {isLogoDragActive ? 'Drop logo here' : 'Drag & drop or click'}
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
