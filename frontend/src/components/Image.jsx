import { useState } from 'react';

const Image = ({ src, alt, className, fallback = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500' }) => {
    const [imgSrc, setImgSrc] = useState(src || fallback);
    const [isError, setIsError] = useState(false);

    const handleError = () => {
        if (!isError) {
            setImgSrc(fallback);
            setIsError(true);
        }
    };

    return (
        <img
            src={imgSrc}
            alt={alt}
            className={className}
            onError={handleError}
            loading="lazy"
        />
    );
};

export default Image;
