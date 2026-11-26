
import {
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_PDF_UPLOAD_PRESET,
} from '../cloudinary'

export const uploadPdfToCloudinary = async (file) => {
    if (!file) {
        throw new Error('Please select a PDF file.')
    }

    // Allow PDF files only
    if (file.type !== 'application/pdf') {
        throw new Error('Only PDF files are allowed.')
    }

    // Maximum file size: 10 MB
    if (file.size > 10 * 1024 * 1024) {
        throw new Error('PDF size must be less than 10 MB.')
    }

    const formData = new FormData()

    formData.append('file', file)
    formData.append('upload_preset', CLOUDINARY_PDF_UPLOAD_PRESET)

    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/raw/upload`,
        {
            method: 'POST',
            body: formData,
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(
            data.error?.message || 'PDF upload failed.'
        )
    }

    return {
        pdfUrl: data.secure_url,
        publicId: data.public_id,
    }
}
