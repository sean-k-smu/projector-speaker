import React, { useState } from 'react';
import { Navigate, useLocation } from "react-router-dom";
import axios from 'axios';
import { serverHost } from '../constants';
import { useNavigate } from 'react-router-dom';

export default function Upload() {

    const [uploadSuccess, setUploadSuccess] = useState(false);

    const [prompt, setPrompt] = useState("");
    const navigate = useNavigate();
    const handleSubmit = async () => {
    // Build the upload here: the photo plus its description.
    const formData = new FormData();
    formData.append("image", file);
    formData.append("prompt", prompt);

    //attempt to upload
    try {
      const res = await axios.post(
        `${serverHost}/api/upload`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      //ensuring it goes through

      // Optionally, you can navigate to another page or show a success message here
        if (position + 1 < fileArray.length) {
            setPrompt(""); // Clear the prompt for the next image
        navigate("/upload", {
            state: {
                file: fileArray,
                position: position + 1,
                message: "Upload successful! Please provide a description for the next image."
            }
        });
    } else {
        setUploadSuccess(true);
    }
      
      



    } catch (err) {
      console.error("Upload failed:", err);
    }
    
    };
    const location = useLocation();

     // Access the file at the specified position
    const fileArray = location.state?.file || [];
    const position = location.state?.position || 0;
    const file = fileArray[position];
    const message = location.state?.message || "";

    // Opened directly or refreshed: there's no photo to upload, so go back to the Gallery.
    if (!file) return <Navigate to="/gallery" replace />;

if (uploadSuccess) {
    return (
        <main className="min-h-screen flex justify-center items-center">
            <div className="text-center">
                <h1 data-cy="upload-success" className="text-4xl text-gray-900 dark:text-yellow-100">
                    Upload Successful!
                </h1>

                <p className="mt-4 text-xl text-gray-900 dark:text-yellow-100">
                    Your image has been submitted for administrative review.
                </p>
            </div>
        </main>
    );
}
else{

    return (
        <main className="min-h-screen flex justify-center items-center">

            
            <div className="flex flex-col items-center gap-6">
                <p className="text-center text-gray-700 dark:text-yellow-100 mb-4">
                {message}
                </p>
                <img 
                style={{ maxWidth: "600px", maxHeight: "600px" }}
                src={URL.createObjectURL(file)}
                alt="Preview"
            />

                <textarea
                data-cy="upload-description"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter a description..."
                    className="w-96 h-40 border rounded-lg p-3"
                />
                <div className="flex gap-4">
                <button
                data-cy="skip-upload"
                    onClick={() => {
                        setPrompt("");
                        if (position + 1 === fileArray.length) {
                            navigate("/gallery");
                        } else {
                            navigate("/upload", { state: { file: fileArray, position: position + 1 } });
                        }
                    }}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                >
                    Skip this photo
                </button>

                <button
                    data-cy="submit-upload"
                    onClick={handleSubmit}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                >
                    Submit
                </button>
                </div>

                <p className="mt-4 text-sm text-gray-500 dark:text-yellow-100">
                    Note: Your submission will be reviewed by an administrator before it appears in the gallery.

                </p>

                <p className="mt-4 text-sm text-gray-700 dark:text-yellow-100">
                    Submission {position + 1} of {fileArray.length}
                </p>



            </div>

        </main>
    );
}
}
