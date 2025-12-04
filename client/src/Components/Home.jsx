// const Home =()=>{
// return(
//     <>
//     <img alt='img' src="./logo.png" width='100%' height='100%' style={{paddingTop:"6%"}}/>
//     </>
// )
// }
// export default Home

import React, { useEffect, useState } from 'react';
import { Galleria } from 'primereact/galleria';

const Home = () => {
    const [images, setImages] = useState([]);
    const inside = true; 
    const position = 'bottom'; 

    useEffect(() => {
        const imageArray = [
            {
                itemImageSrc: 'home1.png', // נתיב לתמונה בתיקיית public
                alt: 'Description for image 1'
            },
            {
                itemImageSrc: 'home2.png',
                alt: 'Description for image 2'
            },
            {
                itemImageSrc: 'home3.png',
                alt: 'Description for image 3'
            },{
                itemImageSrc: 'home4.png',
                alt: 'Description for image 3'
            },{
                itemImageSrc: 'home5.png',
                alt: 'Description for image 3'
            }
        ];

        setImages(imageArray);
    }, []);

        const itemTemplate = (item) => {
        return (
            <div style={{ position: 'relative', width: '100%', height: '88vh' }}>
                <img 
                    src={item.itemImageSrc} 
                    alt={item.alt} 
                    style={{
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover', 
                    }} 
                />
                <div style={{
                    position: 'absolute',
                    top: '45%',
                    left: '33%',
                    color: 'white', 
                    fontSize: '4rem',
                    textShadow: '2px 2px 4px rgba(0.9, 0.9, 0.9, 0.9)' 
                }}>
                    
                </div>
            </div>
        );
    };

    return (
        <div className="card">
            <Galleria 
                value={images} 
                style={{ maxWidth: '100%', height: '90vh' }} 
                showThumbnails={false} 
                showIndicators 
                showIndicatorsOnItem={inside} 
                indicatorsPosition={position}
                item={itemTemplate} 
                autoPlay 
                circular
                transitionDuration={"4"} 
                responsiveOptions={[ 
                    {
                        breakpoint: '1024px',
                        numVisible: 1
                    },
                    {
                        breakpoint: '768px',
                        numVisible: 1
                    },
                    {
                        breakpoint: '560px',
                        numVisible: 1
                    }
                ]}
            />
        </div>
    );
};

export default Home;


