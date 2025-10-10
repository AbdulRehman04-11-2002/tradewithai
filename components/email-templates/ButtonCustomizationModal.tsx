'use client'

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ButtonConfig } from '@/services/interface/email-template/email-template.interface';
import { DEFAULT_BUTTON_CONFIG } from '@/utils/constant';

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
  const [buttonConfig, setButtonConfig] = useState(DEFAULT_BUTTON_CONFIG);

  // Initialize with existing button values if editing
  React.useEffect(() => {
    if (existingButton && isOpen) {
      setButtonConfig(existingButton);
    } else if (isOpen) {
      setButtonConfig(DEFAULT_BUTTON_CONFIG);
    }
  }, [existingButton, isOpen]);

  const handleChange = (key: keyof ButtonConfig, value: string) => {
    setButtonConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleInsert = () => {
    onInsert(buttonConfig);
    onClose();
    setButtonConfig(DEFAULT_BUTTON_CONFIG); // Reset form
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
              value={buttonConfig.text}
              onChange={(e) => handleChange('text', e.target.value)}
              placeholder="Click Here"
            />
          </div>

          {/* Button URL */}
          <div className="space-y-2">
            <Label htmlFor="button-url">Link URL</Label>
            <Input
              id="button-url"
              type="url"
              value={buttonConfig.url}
              onChange={(e) => handleChange('url', e.target.value)}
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
                  value={buttonConfig.bgColor}
                  onChange={(e) => handleChange('bgColor', e.target.value)}
                  className="w-12 h-10 rounded border cursor-pointer"
                />
                <Input
                  id="bg-color"
                  value={buttonConfig.bgColor}
                  onChange={(e) => handleChange('bgColor', e.target.value)}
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
                  value={buttonConfig.textColor}
                  onChange={(e) => handleChange('textColor', e.target.value)}
                  className="w-12 h-10 rounded border cursor-pointer"
                />
                <Input
                  id="text-color"
                  value={buttonConfig.textColor}
                  onChange={(e) => handleChange('textColor', e.target.value)}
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
                value={buttonConfig.fontSize}
                onChange={(e) => handleChange('fontSize', e.target.value)}
                min="10"
                max="32"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="padding-v">Padding V (px)</Label>
              <Input
                id="padding-v"
                type="number"
                value={buttonConfig.paddingVertical}
                onChange={(e) => handleChange('paddingVertical', e.target.value)}
                min="0"
                max="50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="padding-h">Padding H (px)</Label>
              <Input
                id="padding-h"
                type="number"
                value={buttonConfig.paddingHorizontal}
                onChange={(e) => handleChange('paddingHorizontal', e.target.value)}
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
              value={buttonConfig.borderRadius}
              onChange={(e) => handleChange('borderRadius', e.target.value)}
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
                variant={buttonConfig.alignment === 'left' ? 'default' : 'outline'}
                onClick={() => handleChange('alignment', 'left')}
                className="flex-1"
              >
                Left
              </Button>
              <Button
                type="button"
                variant={buttonConfig.alignment === 'center' ? 'default' : 'outline'}
                onClick={() => handleChange('alignment', 'center')}
                className="flex-1"
              >
                Center
              </Button>
              <Button
                type="button"
                variant={buttonConfig.alignment === 'right' ? 'default' : 'outline'}
                onClick={() => handleChange('alignment', 'right')}
                className="flex-1"
              >
                Right
              </Button>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="border rounded-md p-4 bg-gray-50" style={{ textAlign: buttonConfig.alignment }}>
              <a
                href={buttonConfig.url}
                style={{
                  display: 'inline-block',
                  padding: `${buttonConfig.paddingVertical}px ${buttonConfig.paddingHorizontal}px`,
                  backgroundColor: buttonConfig.bgColor,
                  color: buttonConfig.textColor,
                  textDecoration: 'none',
                  borderRadius: `${buttonConfig.borderRadius}px`,
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: `${buttonConfig.fontSize}px`,
                  fontWeight: 500
                }}
              >
                {buttonConfig.text}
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
