import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useParams } from "react-router-dom";

function IcecreamDetail({products}) {
    const [icecream, setIcecream] = useState()
    const {ID} = useParams()

    useEffect(() => {
        const found = products.find((v) => v.id == ID);
        setIcecream(found);
    }, [ID, products]);

    if (!icecream) return null;

    return (
        <div className="container py-5">
            <div className="card border-0 shadow-sm rounded-3 overflow-hidden" style={{ background: 'var(--sam-card)' }}>
                <div className="row g-0">
                    <div className="col-md-6">
                        <img
                            src={icecream.image}
                            alt={icecream.name}
                            className="img-fluid h-100 w-100"
                            style={{ objectFit: 'cover', minHeight: '400px' }}
                        />
                    </div>
                    <div className="col-md-6">
                        <div className="card-body p-5">
                            <span className="badge mb-3" style={{ background: 'var(--sam-accent)', color: '#fff', borderRadius: '4px', fontWeight: 500 }}>
                                Ice Cream
                            </span>
                            <h1 className="mb-3">{icecream.name}</h1>
                            <p className="text-muted fs-6">
                                Made fresh in our Pune parlour. Smooth, dense, and built on the real thing.
                            </p>
                            <h6 className="mt-4 mb-2" style={{ fontFamily: 'Inter', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--sam-ink-soft)' }}>
                                Made with
                            </h6>
                            <p className="fs-5" style={{ fontFamily: 'Fraunces', fontStyle: 'italic' }}>
                                {icecream.ingredient}
                            </p>
                            <h2 className="fw-bold mt-4 mb-4" style={{ color: 'var(--sam-ink)' }}>
                                ₹{icecream.price}
                            </h2>
                            <div className="d-flex gap-2">
                                <button className="btn btn-primary btn-lg flex-fill">Add to Cart</button>
                                <button className="btn btn-warning btn-lg flex-fill">Buy Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IcecreamDetail;