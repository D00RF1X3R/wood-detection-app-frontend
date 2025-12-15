import { useRef } from "react";
import type { Dispatch, SetStateAction } from "react";
import { unzipImages } from "./unzipImages";

interface Props {
  setImages: Dispatch<SetStateAction<string[]>>;
  className?: string;
}

export default function ImageUpload({ setImages, className }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const uploadFiles = async (files: FileList) => {
    if (!files.length) return;

    const formData = new FormData();
    Array.from(files).forEach(file =>
      formData.append("images", file)
    );

    const res = await fetch(import.meta.env.VITE_API_URL + "/image-upload", {
      method: "POST",
      body: formData,
    });

    const imageUrls = await unzipImages(res);
    if (imageUrls) {
      setImages(imageUrls);
    }

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      uploadFiles(e.target.files);
    }
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    uploadFiles(e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const onClick = () => {
    inputRef.current?.click();
  };

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onClick={onClick}
      className={`
        cursor-pointer
        border-2 border-dashed
        border-bgLightD
        rounded-lg
        p-6
        text-center
        hover:bg-bgDarkD/30
        transition
        ${className ?? ""}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={onInputChange}
        className="hidden"
      />

      <p className="text-sm opacity-70 text-tLightD">
        Перетащи изображения сюда <br />
        или <span className="underline">нажми для выбора</span>
      </p>
    </div>
  );
}
