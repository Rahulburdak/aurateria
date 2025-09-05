import React, { useEffect, useState } from 'react';
import phoe from '../../assets/about/image.png';
import '../../css/developservice.css';
import img1 from '../../assets/ser_app/android.png';
import img2 from '../../assets/ser_app/ios.png';
import img3 from '../../assets/ser_app/flutter.png';
import img4 from '../../assets/ser_app/reactnative.jpg';
import img5 from '../../assets/ser_app/pwaa.png';
import img6 from '../../assets/ser_app/maitainance.png';
import img7 from '../../assets/ser_web/custom.jpg'
import img8 from '../../assets/ser_web/cms.png'
import img9 from '../../assets/ser_web/ecomm.png'
import img10 from '../../assets/ser_web/frontend.png'
import img11 from '../../assets/ser_web/backend.png'
import img12 from '../../assets/ser_web/pwa.png';
import img13 from '../../assets/ser_soft/img13.jpg';
import img14 from '../../assets/ser_soft/img14.jpg';
import img15 from '../../assets/ser_soft/img15.jpg';
import img16 from '../../assets/ser_soft/img16.png';
import img17 from '../../assets/ser_soft/img17.png';
import img18 from '../../assets/ser_soft/img18.png';
import img19 from '../../assets/ser_ecom/img19.png';
import img20 from '../../assets/ser_ecom/img20.png';
import img21 from '../../assets/ser_ecom/img21.png';
import img22 from '../../assets/ser_ecom/img22.png';
import img23 from '../../assets/ser_ecom/img23.png';
import img24 from '../../assets/ser_ecom/img24.png';
import img25 from '../../assets/ser_uiux/img25.png';
import img26 from '../../assets/ser_uiux/img26.jpg';
import img27 from '../../assets/ser_uiux/img27.jpg';
import img28 from '../../assets/ser_uiux/img28.png';
import img29 from '../../assets/ser_uiux/img29.jpg';
import img30 from '../../assets/ser_uiux/img30.png';
import img31 from '../../assets/ser_cloud/img31.jpg';
import img32 from '../../assets/ser_cloud/img32.jpg';
import img33 from '../../assets/ser_cloud/img33.png';
import img34 from '../../assets/ser_cloud/img34.png';
import img35 from '../../assets/ser_cloud/img35.jpg';
import img36 from '../../assets/ser_cloud/img36.jpg';
import img37 from '../../assets/ser_qatesting/img37.jpg';
import img38 from '../../assets/ser_qatesting/img38.jpg';
import img39 from '../../assets/ser_qatesting/img39.png';
import img40 from '../../assets/ser_qatesting/img40.jpg';
import img41 from '../../assets/ser_qatesting/img41.png';
import img42 from '../../assets/ser_qatesting/img42.jpg';
import img43 from '../../assets/ser_iot/img43.jpg';
import img44 from '../../assets/ser_iot/img44.jpg';
import img45 from '../../assets/ser_iot/img45.jpg';
import img46 from '../../assets/ser_iot/img46.jpg';
import img47 from '../../assets/ser_iot/img47.jpeg';
import img48 from '../../assets/ser_iot/img48.jpg';


import { useParams } from 'react-router-dom';

const Developservice = ({head , data , name}) => {
    const [imgData , setImageData] = useState(0)
    const {param} = useParams()
    const app_imgs = [img1 , img2 , img4, img3  , img5 , img6]
    const web_imgs = [img7 , img8 , img9, img10 , img11 , img12]
    const soft_imgs  = [ img13 , img14 , img15 , img16 , img17 , img18]
    const ecom_imgs  = [ img19 , img20 , img21 , img22 , img23 , img24]
    const uiux_imgs  = [ img25 , img26 , img27 , img28 , img29 , img30]
    const cloud_imgs  = [ img31 , img32 , img33 , img34 , img35 , img36]
    const qatesting_imgs  = [ img37 , img38 , img39 , img40 , img41 , img42]
    const iot_imgs  = [ img43 , img44 , img45 , img46 , img47 , img48]    

    useEffect(()=>{
        if(name === 'app'){
            setImageData(app_imgs)
        }
        else if(name === 'web'){
            setImageData(web_imgs)
        }
        else if(name === 'software'){
            setImageData(soft_imgs)
        }

        else if (name === 'ecommerce'){
            setImageData(ecom_imgs)
        }

         else if (name === 'uiux'){
            setImageData(uiux_imgs)
        }

        else if (name === 'cloud'){
            setImageData(cloud_imgs)
        }

        else if (name === 'qa_testing'){
            setImageData(qatesting_imgs)
        }

        else if (name === 'iot'){
            setImageData(iot_imgs)
        }
    } , [name])
    
    
  return (
    <section id='develop_service_container'>
        <h1 className='fajalla'>{head}</h1>

        <div className="develop-wrapper develo-wrapper-img">
            {
                data.map((item , i)=>{
                
                    return(
                        <div className="develop-card">
                <figure>
                    <img src={imgData[i]} alt="img-error" />
                </figure>

                <h3>
                {item.head}
                </h3>
                <p>{item.para}</p>
            </div>
                    )
                
                })
            }
        </div>
    </section>
  )
}

export default Developservice;