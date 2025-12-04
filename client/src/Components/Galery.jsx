import React, { useState, useEffect } from 'react';
import { BrowserRouter, Route, useLocation } from 'react-router-dom';
import { Galleria } from 'primereact/galleria';

const PhotoService = {
    getImages: () => ([
        { itemImageSrc: 'image1.jpg', thumbnailImageSrc: 'thumbnail1.jpg', alt: "Image 1" },
        { itemImageSrc: 'image2.jpg', thumbnailImageSrc: 'thumbnail2.jpg', alt: "Image 2" },
        { itemImageSrc: 'image3.jpg', thumbnailImageSrc: 'thumbnail3.jpg', alt: "Image 3" }
    ])
};

const BasicDemo = () => {
    const [images, setImages] = useState(null);
    const responsiveOptions = [
        {
            breakpoint: '991px',
            numVisible: 4
        },
        {
            breakpoint: '767px',
            numVisible: 3
        },
        {
            breakpoint: '575px',
            numVisible: 1
        }];

    useEffect(() => {
        PhotoService.getImages().then(data => setImages(data));
    }, []);

    const itemTemplate = (item) => {
        return <img src={item.itemImageSrc} alt={item.alt} style={{ width: '100%' }} />;
    };

    const thumbnailTemplate = (item) => {
        return <img src={item.thumbnailImageSrc} alt={item.alt} />;
    };

    return (
        <div className="card">
            <Galleria
                value={images}
                responsiveOptions={responsiveOptions}
                numVisible={5}
                style={{ maxWidth: '640px' }}
                item={itemTemplate}
                thumbnail={thumbnailTemplate}
            />
        </div>
    );
};

const GalleryWithRouter = () => {
    const location = useLocation();
    const currentRoute = location.pathname;

    return (
        <BrowserRouter>
            <Route render={() => <BasicDemo currentRoute={currentRoute} />} />
        </BrowserRouter>
    );
};

export default GalleryWithRouter;