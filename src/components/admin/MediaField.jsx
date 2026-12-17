
"use client";

import { useRef, useState } from "react";
import {
  FiImage,
  FiPlus,
  FiTrash2,
  FiX,
  FiArrowUp,
  FiArrowDown,
  FiExternalLink,
  FiUpload,
  FiLoader,
} from "react-icons/fi";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

async function uploadImage(file) {
  const formData = new FormData();
  formData.append("images", file);

  const response = await fetch(`${API_URL}/admin/upload`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Image upload failed.");
  }

  // Supports the single-image response and an images array response.
  const imageUrl =
    result.data?.image?.url ||
    result.data?.images?.[0]?.url ||
    result.data?.url ||
    result.data?.image ||
    "";

  if (!imageUrl || typeof imageUrl !== "string") {
    throw new Error("The server did not return a valid image URL.");
  }

  return imageUrl;
}

export function ImagePreview({
  src,
  alt = "Image preview",
  height = "h-48",
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${height} flex items-center justify-center rounded-xl border border-dashed border-[#dcd8d0] bg-[#f8f7f4] text-center`}
      >
        <div className="text-[#aaa49b]">
          <FiImage size={25} className="mx-auto mb-2" />
          <p className="text-xs">
            {src ? "Unable to load image" : "No image added"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${height} flex items-center justify-center overflow-hidden rounded-xl border border-[#eae8e3] bg-[#f8f7f4] p-2`}
    >
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        onLoad={() => setFailed(false)}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  );
}

export function MediaField({
  label,
  value,
  onChange,
  readOnly = false,
  description,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];

    // Allow selecting the same file again later.
    event.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const imageUrl = await uploadImage(file);
      onChange(imageUrl);
    } catch (err) {
      setError(err.message || "Unable to upload image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-w-0 space-y-3">
      <div>
        <label className="text-sm font-semibold text-[#403d39]">
          {label}
        </label>

        {description && (
          <p className="mt-1 text-xs leading-5 text-[#99938b]">
            {description}
          </p>
        )}
      </div>

      <ImagePreview src={value} alt={label} />

      {!readOnly && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={handleUpload}
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#c6382b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#a92d27] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading ? (
                <FiLoader className="animate-spin" />
              ) : (
                <FiUpload />
              )}

              {uploading
                ? "Uploading..."
                : value
                  ? "Replace image"
                  : "Upload image"}
            </button>

            {value && (
              <button
                type="button"
                disabled={uploading}
                onClick={() => {
                  setError("");
                  onChange("");
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
              >
                <FiX />
                Remove
              </button>
            )}

            {value && (
              <a
                href={value}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center rounded-xl border border-[#eae8e3] px-4 py-3 text-sm text-[#625e58] hover:bg-[#f8f7f4]"
                title="Open image"
              >
                <FiExternalLink />
              </a>
            )}
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#625e58]">
              Or enter image URL
            </label>

            <input
              type="text"
              value={value || ""}
              onChange={(e) => {
                setError("");
                onChange(e.target.value);
              }}
              placeholder="Enter image URL or image path"
              className="w-full min-w-0 rounded-xl border border-[#eae8e3] bg-white px-4 py-3 text-sm outline-none focus:border-[#c6382b]"
            />
          </div>
        </>
      )}

      {readOnly && value && (
        <p className="break-all text-xs text-[#85817c]">{value}</p>
      )}

      {error && (
        <p className="text-xs font-medium text-red-600">{error}</p>
      )}

      <p className="text-[11px] text-[#99938b]">
        Uploaded images are converted to WebP on the server.
      </p>
    </div>
  );
}

export function GalleryEditor({
  label = "Image gallery",
  value = [],
  onChange,
  readOnly = false,
}) {
  const images = Array.isArray(value) ? value : [];
  const inputRef = useRef(null);

  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";

    if (!files.length) return;

    const invalidFile = files.find(
      (file) => !file.type.startsWith("image/")
    );

    if (invalidFile) {
      setError("Please select valid image files only.");
      return;
    }

    setUploading(true);
    setError("");

const uploadedUrls = [];

try {
  for (const file of files) {
    const url = await uploadImage(file);
    uploadedUrls.push(url);
  }

  onChange([...images, ...uploadedUrls]);
} catch (err) {
  if (uploadedUrls.length) {
    onChange([...images, ...uploadedUrls]);
  }

  setError(err.message || "Unable to upload gallery images.");
} finally {
  setUploading(false);
}
  };

  const updateImage = (index, nextValue) => {
    onChange(
      images.map((image, i) =>
        i === index ? nextValue : image
      )
    );
  };

  const removeImage = (index) => {
    onChange(images.filter((_, i) => i !== index));
  };

  const moveImage = (index, direction) => {
    const next = [...images];
    const target = index + direction;

    if (target < 0 || target >= next.length) return;

    [next[index], next[target]] = [
      next[target],
      next[index],
    ];

    onChange(next);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#403d39]">
            {label}
          </h3>

          <p className="mt-1 text-xs text-[#99938b]">
            {images.length} image{images.length === 1 ? "" : "s"}
          </p>
        </div>

        {!readOnly && (
          <>
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              className="hidden"
              onChange={handleUpload}
            />

            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-2 rounded-xl bg-[#c6382b] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#a92d27] disabled:opacity-60"
            >
              {uploading ? (
                <FiLoader className="animate-spin" />
              ) : (
                <FiPlus />
              )}

              {uploading ? "Uploading..." : "Add images"}
            </button>
          </>
        )}
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
          {error}
        </p>
      )}

      {images.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#dcd8d0] bg-[#faf9f7] p-8 text-center">
          <FiImage
            className="mx-auto mb-2 text-[#aaa49b]"
            size={25}
          />

          <p className="text-sm text-[#85817c]">
            No gallery images added yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {images.map((src, index) => (
            <div
              key={`${index}-${src}`}
              className="min-w-0 rounded-2xl border border-[#eae8e3] bg-white p-3"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#625e58]">
                  Image {index + 1}
                </span>

                {!readOnly && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => moveImage(index, -1)}
                      className="rounded-lg p-2 text-[#85817c] hover:bg-[#f5f3ef] disabled:opacity-30"
                      title="Move up"
                    >
                      <FiArrowUp />
                    </button>

                    <button
                      type="button"
                      disabled={index === images.length - 1}
                      onClick={() => moveImage(index, 1)}
                      className="rounded-lg p-2 text-[#85817c] hover:bg-[#f5f3ef] disabled:opacity-30"
                      title="Move down"
                    >
                      <FiArrowDown />
                    </button>

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="Remove image"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                )}
              </div>

              <ImagePreview
                src={src}
                alt={`Gallery image ${index + 1}`}
                height="h-44"
              />

              {!readOnly && (
                <input
                  type="text"
                  value={src || ""}
                  onChange={(e) =>
                    updateImage(index, e.target.value)
                  }
                  placeholder="Enter image URL"
                  className="mt-3 w-full rounded-lg border border-[#eae8e3] px-3 py-2.5 text-xs outline-none focus:border-[#c6382b]"
                />
              )}

              {readOnly && (
                <p className="mt-3 break-all text-[11px] text-[#85817c]">
                  {src}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {uploading && (
        <p className="text-xs text-[#85817c]">
          Uploading images. Please keep this page open until the upload finishes.
        </p>
      )}
    </div>
  );
}

export default MediaField;
