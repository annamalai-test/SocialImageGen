import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { Canvas, Textbox, FabricImage, FabricText, Circle } from 'fabric';
import type { PlatformPreset } from '@shared/schema';

interface CanvasEditorProps {
  template: PlatformPreset;
  backgroundImage: string | null;
  logoImage: string | null;
  logoPosition: 'top-left' | 'top-right';
  logoSize: number;
  textConfig: {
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
  footerConfig: {
    enabled: boolean;
    websiteUrl: string;
    socialIcons: string[];
    iconSize: number;
    fontSize: number;
    layout: 'horizontal' | 'vertical';
  };
  dateConfig: {
    enabled: boolean;
    format: 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'Month DD, YYYY';
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    fontSize: number;
  };
  zoom: number;
}

export const CanvasEditor = forwardRef<Canvas | null, CanvasEditorProps>(
  (
    {
      template,
      backgroundImage,
      logoImage,
      logoPosition,
      logoSize,
      textConfig,
      footerConfig,
      dateConfig,
      zoom,
    },
    ref
  ) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fabricCanvasRef = useRef<Canvas | null>(null);
    const objectRefsRef = useRef<{
      background?: FabricImage;
      mainText?: Textbox;
      logo?: FabricImage;
      dateText?: FabricText;
      footerText?: FabricText;
      footerIcons?: Circle[];
    }>({});

    useImperativeHandle(ref, () => fabricCanvasRef.current!);

    useEffect(() => {
      if (!canvasRef.current || fabricCanvasRef.current) return;

      const canvas = new Canvas(canvasRef.current, {
        width: template.width,
        height: template.height,
        backgroundColor: '#ffffff',
      });

      fabricCanvasRef.current = canvas;

      return () => {
        canvas.dispose();
        fabricCanvasRef.current = null;
      };
    }, []);

    useEffect(() => {
      const canvas = fabricCanvasRef.current;
      if (!canvas) return;

      canvas.setDimensions({
        width: template.width,
        height: template.height,
      });

      if (objectRefsRef.current.background) {
        canvas.remove(objectRefsRef.current.background);
        objectRefsRef.current.background = undefined;
      }
      if (objectRefsRef.current.mainText) {
        canvas.remove(objectRefsRef.current.mainText);
        objectRefsRef.current.mainText = undefined;
      }
      if (objectRefsRef.current.logo) {
        canvas.remove(objectRefsRef.current.logo);
        objectRefsRef.current.logo = undefined;
      }
      if (objectRefsRef.current.dateText) {
        canvas.remove(objectRefsRef.current.dateText);
        objectRefsRef.current.dateText = undefined;
      }
      if (objectRefsRef.current.footerText) {
        canvas.remove(objectRefsRef.current.footerText);
        objectRefsRef.current.footerText = undefined;
      }
      if (objectRefsRef.current.footerIcons) {
        objectRefsRef.current.footerIcons.forEach((icon) => canvas.remove(icon));
        objectRefsRef.current.footerIcons = undefined;
      }

      const renderCanvas = async () => {
        if (backgroundImage) {
          try {
            const img = await FabricImage.fromURL(
              backgroundImage,
              { crossOrigin: 'anonymous' },
              {
                left: 0,
                top: 0,
                selectable: false,
                evented: false,
              }
            );
            img.scaleToWidth(template.width);
            img.scaleToHeight(template.height);
            canvas.add(img);
            canvas.sendToBack(img);
            objectRefsRef.current.background = img;
          } catch (error) {
            console.error('Error loading background image:', error);
          }
        }

        const mainText = new Textbox(textConfig.content, {
          left: template.width / 2,
          top: template.height / 2,
          width: template.width * 0.8,
          fontFamily: textConfig.fontFamily,
          fontSize: textConfig.fontSize,
          fontWeight: textConfig.fontWeight,
          fontStyle: textConfig.fontStyle,
          textAlign: textConfig.textAlign,
          fill: textConfig.color,
          lineHeight: textConfig.lineHeight,
          charSpacing: textConfig.letterSpacing * 10,
          originX: 'center',
          originY: 'center',
        });
        canvas.add(mainText);
        objectRefsRef.current.mainText = mainText;

        if (logoImage) {
          try {
            const logo = await FabricImage.fromURL(
              logoImage,
              { crossOrigin: 'anonymous' },
              {
                selectable: true,
              }
            );
            const scale = logoSize / Math.max(logo.width!, logo.height!);
            logo.scale(scale);
            const padding = 30;
            logo.set({
              left: logoPosition === 'top-left' ? padding : template.width - logoSize - padding,
              top: padding,
            });
            canvas.add(logo);
            objectRefsRef.current.logo = logo;
          } catch (error) {
            console.error('Error loading logo:', error);
          }
        }

        if (dateConfig.enabled) {
          const today = new Date();
          let dateStr = '';
          
          switch (dateConfig.format) {
            case 'MM/DD/YYYY':
              dateStr = `${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}/${today.getFullYear()}`;
              break;
            case 'DD/MM/YYYY':
              dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
              break;
            case 'Month DD, YYYY':
              const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
              dateStr = `${months[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}`;
              break;
          }

          const dateText = new FabricText(dateStr, {
            fontSize: dateConfig.fontSize,
            fill: '#666666',
            fontFamily: 'Inter',
          });

          const padding = 30;
          let left = padding;
          let top = padding;

          if (dateConfig.position.includes('right')) {
            left = template.width - dateText.width! - padding;
          }
          if (dateConfig.position.includes('bottom')) {
            top = template.height - dateText.height! - padding;
          }

          dateText.set({ left, top, selectable: true });
          canvas.add(dateText);
          objectRefsRef.current.dateText = dateText;
        }

        if (footerConfig.enabled && (footerConfig.websiteUrl || footerConfig.socialIcons.length > 0)) {
          const footerPadding = 30;
          const footerY = template.height - footerPadding;

          if (footerConfig.websiteUrl) {
            const urlText = new FabricText(footerConfig.websiteUrl, {
              fontSize: footerConfig.fontSize,
              fill: '#666666',
              fontFamily: 'Inter',
              left: template.width / 2,
              top: footerY - footerConfig.fontSize - 10,
              originX: 'center',
              selectable: true,
            });
            canvas.add(urlText);
            objectRefsRef.current.footerText = urlText;
          }

          if (footerConfig.socialIcons.length > 0) {
            const iconSpacing = footerConfig.iconSize + 15;
            const totalWidth = footerConfig.socialIcons.length * iconSpacing - 15;
            let startX = (template.width - totalWidth) / 2;
            const icons: Circle[] = [];

            footerConfig.socialIcons.forEach((iconId) => {
              const circle = new Circle({
                radius: footerConfig.iconSize / 2,
                fill: '#000000',
                left: startX,
                top: footerY - footerConfig.iconSize,
                selectable: true,
              });
              canvas.add(circle);
              icons.push(circle);
              startX += iconSpacing;
            });
            objectRefsRef.current.footerIcons = icons;
          }
        }

        canvas.renderAll();
      };

      renderCanvas();
    }, [
      template,
      backgroundImage,
      logoImage,
      logoPosition,
      logoSize,
      textConfig,
      footerConfig,
      dateConfig,
    ]);

    const displayScale = Math.min(800 / template.width, 600 / template.height) * (zoom / 100);

    return (
      <div
        className="bg-white shadow-2xl rounded-md overflow-hidden"
        style={{
          width: template.width * displayScale,
          height: template.height * displayScale,
        }}
        data-testid="canvas-container"
      >
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '100%',
          }}
        />
      </div>
    );
  }
);

CanvasEditor.displayName = 'CanvasEditor';
