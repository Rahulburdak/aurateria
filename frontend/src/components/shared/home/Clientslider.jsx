import React from 'react';
import '../../css/offerservices.css';
import qatar from '../../assets/logos/qatar.png';
import ceat from '../../assets/logos/ceat.png';
import citibank from '../../assets/logos/citibank.png';
import tokopedia from '../../assets/logos/tokopedia.png';
import trivago from '../../assets/logos/trivago.png';
import westin from '../../assets/logos/westin.png';
import zydus from '../../assets/logos/zydus.png';

const Clientslider = () => {
  return (
<div className="marquee-wrapper">
        <div className="marquee">
          <figure><img src={qatar} alt="qatar logo" /></figure>
          <figure><img src={ceat} alt="ceat logo" /></figure>
          <figure><img src={citibank} alt="citibank logo" /></figure>
          <figure><img src={tokopedia} alt="tokopedia logo" /></figure>
          <figure><img src={trivago} alt="trivago logo" /></figure>
          <figure><img src={westin} alt="westin logo" /></figure>
          <figure><img src={zydus} alt="zydus logo" /></figure>
          <figure><img src={qatar} alt="qatar logo" /></figure>
          <figure><img src={ceat} alt="ceat logo" /></figure>
          <figure><img src={citibank} alt="citibank logo" /></figure>
        </div>
      </div>  )
}

export default Clientslider;