'use client'

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ButtonConfig } from '@/services/interface/email-template/email-template.interface';

interface ButtonCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (buttonConfig: ButtonConfig) => void;
  existingButton?: ButtonConfig;
}

export default function ButtonCustomizationModal({
  isOpen,
  onClose,
  onInsert,
  existingButton
}: ButtonCustomizationModalProps) {
  const [buttonText, setButtonText] = useState('Click Here');
  const [buttonUrl, setButtonUrl] = useState('#');
  const [bgColor, setBgColor] = useState('#293fcc');
  const [textColor, setTextColor] = useState('#ffffff');
  const [fontSize, setFontSize] = useState('14');
  const [paddingVertical, setPaddingVertical] = useState('10');
  const [paddingHorizontal, setPaddingHorizontal] = useState('24');
  const [borderRadius, setBorderRadius] = useState('4');
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('left');

  // Initialize with existing button values if editing
  React.useEffect(() => {
    if (existingButton && isOpen) {
      setButtonText(existingButton.text);
      setButtonUrl(existingButton.url);
      setBgColor(existingButton.bgColor);
      setTextColor(existingButton.textColor);
      setFontSize(existingButton.fontSize);
      setPaddingVertical(existingButton.paddingVertical);
      setPaddingHorizontal(existingButton.paddingHorizontal);
      setBorderRadius(existingButton.borderRadius);
      setAlignment(existingButton.alignment);
    }
  }, [existingButton, isOpen]);

  const handleInsert = () => {
    const buttonConfig: ButtonConfig = {
      text: buttonText,
      url: buttonUrl,
      bgColor,
      textColor,
      fontSize,
      paddingVertical,
      paddingHorizontal,
      borderRadius,
      alignment
    };

    onInsert(buttonConfig);
    onClose();
    
    // Reset form
    setButtonText('Click Here');
    setButtonUrl('#');
    setBgColor('#293fcc');
    setTextColor('#ffffff');
    setFontSize('14');
    setPaddingVertical('10');
    setPaddingHorizontal('24');
    setBorderRadius('4');
    setAlignment('left');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{existingButton ? 'Edit Button' : 'Customize Button'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Button Text */}
          <div className="space-y-2">
            <Label htmlFor="button-text">Button Text</Label>
            <Input
              id="button-text"
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
              placeholder="Click Here"
            />
          </div>

          {/* Button URL */}
          <div className="space-y-2">
            <Label htmlFor="button-url">Link URL</Label>
            <Input
              id="button-url"
              type="url"
              value={buttonUrl}
              onChange={(e) => setButtonUrl(e.target.value)}
              placeholder="https://example.com"
            />
          </div>

          {/* Colors Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Background Color */}
            <div className="space-y-2">
              <Label htmlFor="bg-color">Background Color</Label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-12 h-10 rounded border cursor-pointer"
                />
                <Input
                  id="bg-color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>

            {/* Text Color */}
            <div className="space-y-2">
              <Label htmlFor="text-color">Text Color</Label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="w-12 h-10 rounded border cursor-pointer"
                />
                <Input
                  id="text-color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          {/* Size Settings */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="font-size">Font Size (px)</Label>
              <Input
                id="font-size"
                type="number"
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                min="10"
                max="32"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="padding-v">Padding V (px)</Label>
              <Input
                id="padding-v"
                type="number"
                value={paddingVertical}
                onChange={(e) => setPaddingVertical(e.target.value)}
                min="0"
                max="50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="padding-h">Padding H (px)</Label>
              <Input
                id="padding-h"
                type="number"
                value={paddingHorizontal}
                onChange={(e) => setPaddingHorizontal(e.target.value)}
                min="0"
                max="100"
              />
            </div>
          </div>

          {/* Border Radius */}
          <div className="space-y-2">
            <Label htmlFor="border-radius">Border Radius (px)</Label>
            <Input
              id="border-radius"
              type="number"
              value={borderRadius}
              onChange={(e) => setBorderRadius(e.target.value)}
              min="0"
              max="50"
            />
          </div>

          {/* Alignment */}
          <div className="space-y-2">
            <Label>Alignment</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={alignment === 'left' ? 'default' : 'outline'}
                onClick={() => setAlignment('left')}
                className="flex-1"
              >
                Left
              </Button>
              <Button
                type="button"
                variant={alignment === 'center' ? 'default' : 'outline'}
                onClick={() => setAlignment('center')}
                className="flex-1"
              >
                Center
              </Button>
              <Button
                type="button"
                variant={alignment === 'right' ? 'default' : 'outline'}
                onClick={() => setAlignment('right')}
                className="flex-1"
              >
                Right
              </Button>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="border rounded-md p-4 bg-gray-50" style={{ textAlign: alignment }}>
              <a
                href={buttonUrl}
                style={{
                  display: 'inline-block',
                  padding: `${paddingVertical}px ${paddingHorizontal}px`,
                  backgroundColor: bgColor,
                  color: textColor,
                  textDecoration: 'none',
                  borderRadius: `${borderRadius}px`,
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: `${fontSize}px`,
                  fontWeight: 500
                }}
              >
                {buttonText}
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleInsert}>
            {existingButton ? 'Update Button' : 'Insert Button'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
