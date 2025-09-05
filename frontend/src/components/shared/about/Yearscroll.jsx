import React from 'react'
import '../../css/yearscrollnew.css';

const Yearscroll = () => {
  return (


   <section id='year_scroll'>
  <section class="fade-in">
      <h1 className='fajalla'>
            Our Journey
        </h1>
      <div class="timeline">
        <div class="event left fade-in">
          <h3>2018</h3>
          <p>
            Started with a vision to redefine digital innovation.
            Aimed to empower startups and enterprises alike.
            Began the journey to craft exceptional experiences.
            {/* Founded with a dream to revolutionize digital experiences for startups and enterprises alike. */}
            </p>
        </div>
        <div class="event right fade-in">
          <h3>2020</h3>
          <p>
            Achieved 50+ successful project deliveries.  
  Expanded service portfolio with DevOps solutions.  
  Introduced Cloud Engineering capabilities.  
  Marked a phase of rapid technical growth.
            {/* Crossed 50+ successful projects. Introduced DevOps and Cloud Engineering services. */}
            </p>
        </div>
        <div class="event left fade-in">
          <h3>2023</h3>
          <p>
            Expanded global presence across key markets.  
  Earned recognition among Asia’s Top 100 Innovators.  
  Strengthened tech leadership and brand value.  
  A milestone year of growth and prestige
            {/* Expanded globally. Recognized in Top 100 Innovative Tech Companies in Asia. */}
            </p>
        </div>
            <div class="event right fade-in">
      <h3>2025</h3>
      <p>
        Launched cutting-edge AI-powered solutions.  
  Established new R&D hubs in Europe and North America.  
  Pushed boundaries in innovation and automation.  
  Set new benchmarks in global tech expansion.
        {/* Launched AI-powered solutions and opened new R&D centers in Europe and North America. */}
        
        </p>
    </div>
      </div>
    </section>
    </section>
  )
}

export default Yearscroll

