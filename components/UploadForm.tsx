"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { uploadFormSchema, type UploadFormValues } from "@/lib/zod";
import { Image as ImageIcon, X, Upload } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import LoadingOverlay from "./LoadingOverlay";

const voices = [
  {
    id: "dave",
    name: "Dave",
    gender: "Male",
    description: "Deep and professional",
  },
  {
    id: "daniel",
    name: "Daniel",
    gender: "Male",
    description: "Friendly and clear",
  },
  {
    id: "chris",
    name: "Chris",
    gender: "Male",
    description: "Energetic and warm",
  },
  {
    id: "rachel",
    name: "Rachel",
    gender: "Female",
    description: "Calm and soothing",
  },
  {
    id: "sarah",
    name: "Sarah",
    gender: "Female",
    description: "Bright and engaging",
  },
];

export default function UploadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadFormSchema),
    defaultValues: {
      title: "",
      author: "",
      voice: "dave",
    },
  });

  const onSubmit = async (values: UploadFormValues) => {
    setIsSubmitting(true);
    // Simulate upload process
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setIsSubmitting(false);
    console.log("Form submitted:", values);
  };

  return (
    <div className="new-book-wrapper">
      <div className="mb-8 flex flex-col items-center">
        <h1 className="page-title-xl mb-2">Add a New Book</h1>
        <p className="subtitle">
          Upload a PDF to generate your interactive interview
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* PDF File Upload */}
          <FormField
            control={form.control}
            name="pdfFile"
            render={({ field }) => (
              <FormItem>
                <label className="form-label">Upload Book PDF</label>
                <FormControl>
                  <div
                    className={`upload-dropzone border-2 border-dashed ${
                      field.value
                        ? "upload-dropzone-uploaded border-[#663820]"
                        : "border-[var(--border-medium)]"
                    }`}
                  >
                    <Input
                      type="file"
                      accept=".pdf"
                      className="hidden"
                      id="pdf-upload"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) field.onChange(file);
                      }}
                    />
                    {!field.value ? (
                      <label
                        htmlFor="pdf-upload"
                        className="w-full h-full flex flex-col items-center justify-center cursor-pointer"
                      >
                        <Upload className="upload-dropzone-icon" />
                        <span className="upload-dropzone-text">
                          Click to upload PDF
                        </span>
                        <span className="upload-dropzone-hint">
                          PDF file (max 50MB)
                        </span>
                      </label>
                    ) : (
                      <div className="flex flex-col items-center justify-center">
                        <Upload className="upload-dropzone-icon" />
                        <div className="flex items-center gap-2">
                          <span className="upload-dropzone-text font-semibold">
                            {field.value.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => field.onChange(undefined)}
                            className="upload-dropzone-remove"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <span className="upload-dropzone-hint text-sm cursor-pointer mt-2">
                          Click to change file
                        </span>
                        <label
                          htmlFor="pdf-upload"
                          className="absolute inset-0 cursor-pointer opacity-0"
                        />
                      </div>
                    )}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <label className="form-label">Title</label>
                <FormControl>
                  <Input
                    placeholder="ex: Rich Dad Poor Dad"
                    className="form-input"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Author */}
          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <label className="form-label">Author Name</label>
                <FormControl>
                  <Input
                    placeholder="ex: Robert Kiyosaki"
                    className="form-input"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Voice Selector */}
          <FormField
            control={form.control}
            name="voice"
            render={({ field }) => (
              <FormItem>
                <label className="form-label">Choose Assistant Voice</label>
                <FormControl>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                        Male Voices
                      </h4>
                      <div className="voice-selector-options flex-wrap">
                        {voices
                          .filter((v) => v.gender === "Male")
                          .map((voice) => (
                            <div
                              key={voice.id}
                              onClick={() => field.onChange(voice.id)}
                              className={`voice-selector-option ${
                                field.value === voice.id
                                  ? "voice-selector-option-selected"
                                  : "voice-selector-option-default"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                    field.value === voice.id
                                      ? "border-[#663820]"
                                      : "border-gray-400"
                                  }`}
                                >
                                  {field.value === voice.id && (
                                    <div className="w-2 h-2 bg-[#663820] rounded-full" />
                                  )}
                                </div>
                                <div>
                                  <div className="font-semibold text-base">
                                    {voice.name}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {voice.description}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                        Female Voices
                      </h4>
                      <div className="voice-selector-options flex-wrap">
                        {voices
                          .filter((v) => v.gender === "Female")
                          .map((voice) => (
                            <div
                              key={voice.id}
                              onClick={() => field.onChange(voice.id)}
                              className={`voice-selector-option ${
                                field.value === voice.id
                                  ? "voice-selector-option-selected"
                                  : "voice-selector-option-default"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                    field.value === voice.id
                                      ? "border-[#663820]"
                                      : "border-gray-400"
                                  }`}
                                >
                                  {field.value === voice.id && (
                                    <div className="w-2 h-2 bg-[#663820] rounded-full" />
                                  )}
                                </div>
                                <div>
                                  <div className="font-semibold text-base">
                                    {voice.name}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {voice.description}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Cover Image Upload */}
          <FormField
            control={form.control}
            name="coverImage"
            render={({ field }) => (
              <FormItem>
                <label className="form-label">Upload Book Cover Image</label>
                <FormControl>
                  <div
                    className={`upload-dropzone border-2 border-dashed ${
                      field.value
                        ? "upload-dropzone-uploaded border-[#663820]"
                        : "border-[var(--border-medium)]"
                    }`}
                  >
                    <Input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      id="cover-upload"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) field.onChange(file);
                      }}
                    />
                    {!field.value ? (
                      <label
                        htmlFor="cover-upload"
                        className="w-full h-full flex flex-col items-center justify-center cursor-pointer"
                      >
                        <ImageIcon className="upload-dropzone-icon" />
                        <span className="upload-dropzone-text">
                          Click to upload cover image
                        </span>
                        <span className="upload-dropzone-hint">
                          Leave empty to auto-generate from PDF
                        </span>
                      </label>
                    ) : (
                      <div className="flex flex-col items-center justify-center">
                        <ImageIcon className="upload-dropzone-icon" />
                        <div className="flex items-center gap-2">
                          <span className="upload-dropzone-text font-semibold">
                            {field.value.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => field.onChange(undefined)}
                            className="upload-dropzone-remove"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <span className="upload-dropzone-hint text-sm cursor-pointer mt-2">
                          Click to change image
                        </span>
                        <label
                          htmlFor="cover-upload"
                          className="absolute inset-0 cursor-pointer opacity-0"
                        />
                      </div>
                    )}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button type="submit" className="form-btn">
            Begin Synthesis
          </button>
        </form>
      </Form>

      <LoadingOverlay isVisible={isSubmitting} />
    </div>
  );
}
