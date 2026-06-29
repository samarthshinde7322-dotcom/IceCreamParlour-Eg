import React from 'react'
import './TodaysOffer.css'

const TodaysOffer = () => {
  return (
    <>
      <div className='container py-5'>
        <h2 className="pp-section-title">Today's special</h2>
        <div className="row">
          <div className="col-12 mb-4">
            <iframe
              className='youtubeVideo'
              src="https://www.youtube.com/embed/8Qbax_1szSs?si=Tyghu_KY16Xs54HZ"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="offer-card">
              <img src="https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800" alt="Strawberry offer" className='offer-img' />
              <h5 className="mt-3 mb-1">Strawberry & Cream</h5>
              <p className="pp-price mb-0">₹ 99</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="offer-card">
              <img src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400" alt="Mango offer" className='offer-img' />
              <h5 className="mt-3 mb-1">Alphonso Mango</h5>
              <p className="pp-price mb-0">₹ 129</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TodaysOffer