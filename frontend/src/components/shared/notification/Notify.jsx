import React, { useEffect, useRef } from 'react';
import '../../css/notify.css';

const Notify = ({ message, removeNotify }) => {
    const parentRef = useRef(null);

    const handleRemovePopup = (e) => {
        if (parentRef.current) {
            parentRef.current.classList.add('remove_notify');
            setTimeout(() => removeNotify(0), 300); 
        }
    };

    useEffect(() => {
        //console.log(parentRef.current.classList);
        
        if (parentRef.current?.classList.contains('remove_notify')) {
            parentRef.current.classList.remove('remove_notify');
        }
    }, []); // correct use of useEffect

    return (
        <main id='notify_parent' ref={parentRef}>
            <section id='notify_cotainer'>
                <div>
                    <i className="fa-solid fa-envelope"></i>
                </div>
                <p>{message}</p>
                <button className='btn primary' onClick={(e)=>handleRemovePopup(e)}>X</button>
            </section>
        </main>
    );
};

export default Notify;
