"use client";

import React, { useCallback, useState } from 'react';
import { CldUploadWidget } from 'next-cloudinary';
import Image from 'next/image';
import { TbPhotoPlus } from 'react-icons/tb';

// Declaración global para Cloudinary (opcional si es necesario)
declare global {
  var cloudinary: any;
}

interface ImageUploadProps {
  onChange: (value: string) => void;
  value: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onChange, value }) => {
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="relative cursor-pointer hover:opacity-70 border-dashed border-2 flex flex-col justify-center items-center h-[300px] max-w-sm">
        <TbPhotoPlus />
        <div className="text-lg">Pulse para subir la imagen</div>
      </div>
    );
  }

  const handleUpload = useCallback(
    (result: any) => {
      onChange(result.info.secure_url);
    },
    [onChange]
  );

  return (
    <CldUploadWidget
      uploadPreset='ajukal8h'
      options={{ maxFiles: 1 }}
      onSuccess={handleUpload}
    >
      {({ open }) => {
        return (
          <div
            onClick={() => open?.()}
            className="relative cursor-pointer hover:opacity-70 border-dashed border-2 flex flex-col justify-center items-center h-[300px] max-w-sm"
          >
            <TbPhotoPlus />
            <div className="text-lg">Pulse para subir la imagen</div>

            {value && (
              <div className="absolute inset-0 w-full h-full">
                <Image alt="upload" sizes="100%" fill style={{ objectFit: 'cover' }} src={value} />
              </div>
            )}
          </div>
        );
      }}
    </CldUploadWidget>
  );
};

export default ImageUpload;
