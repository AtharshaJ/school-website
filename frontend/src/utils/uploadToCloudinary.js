
import {
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_UPLOAD_PRESET,
} from '../cloudinary'

export const uploadToCloudinary = async (file) => {
    if (!file) {
        throw new Error('Please select an image.')
    }

    const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp',
    ]

    if (!allowedTypes.includes(file.type)) {
        throw new Error('Only JPG, PNG and WebP images are allowed.')
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error('Image size must be less than 5 MB.')
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
    formData.append('folder', 'school-website')

    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
            method: 'POST',
            body: formData,
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(
            data.error?.message || 'Image upload failed.'
        )
    }

    return {
        imageUrl: data.secure_url,
        publicId: data.public_id,
    }
}
