import { useState, useEffect, useRef, type FC, type ChangeEvent, type CSSProperties } from "react";

interface ImageInputProps {
  maxHeight: number;
  className?: string;
  name: string;
}

const readFileAsDataURL = (file: File): Promise<string> =>
  new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      resolve(event.target?.result as string);
    };

    reader.readAsDataURL(file);
  });

const resizeImage = (
  imageURL: string,
  canvas: HTMLCanvasElement,
  maxHeight: number
): Promise<string> =>
  new Promise((resolve) => {
    const image = new Image();

    image.onload = () => {
      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("Failed to get canvas context");
      }

      if (image.height > maxHeight) {
        image.width *= maxHeight / image.height;
        image.height = maxHeight;
      }

      context.clearRect(0, 0, canvas.width, canvas.height);
      canvas.width = image.width;
      canvas.height = image.height;

      context.drawImage(image, 0, 0, image.width, image.height);

      resolve(canvas.toDataURL("image/jpeg"));
    };

    image.src = imageURL;
  });

/**
 * A custom <input> that dynamically reads and resizes image files before
 * submitting them to the server as data URLs. Also, shows a preview of the image.
 */

const ImageInput: FC<ImageInputProps> = ({ maxHeight, className, name }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [value, setValue] = useState<string>("");

  const style: CSSProperties = {
    position: "relative",
  };

  const handleFormReset = () => {
    setValue("");
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file?.type.match(/^image\//)) {
      readFileAsDataURL(file).then((originalURL) => {
        if (canvasRef.current) {
          resizeImage(originalURL, canvasRef.current, maxHeight).then((url) => {
            setValue(url);
          });
        }
      });
    } else {
      setValue("");
    }
  };

  useEffect(() => {
    canvasRef.current = document.createElement("canvas");
  }, []);

  useEffect(() => {
    const handleReset = () => handleFormReset();
    const fileInput = fileInputRef.current;

    if (fileInput?.form) {
      fileInput.form.addEventListener("reset", handleReset);

      return () => {
        if (fileInput?.form) {
          fileInput.form.removeEventListener("reset", handleReset);
        }
      };
    }
  }, []);

  if (value) {
    style.backgroundImage = `url("${value}")`;
    style.backgroundRepeat = "no-repeat";
    style.backgroundPosition = "center";
    style.backgroundSize = "cover";
  }

  return (
    <div className={className} style={style}>
      <input type="hidden" name={name} value={value} />
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0,
        }}
      />
    </div>
  );
};

export default ImageInput;
