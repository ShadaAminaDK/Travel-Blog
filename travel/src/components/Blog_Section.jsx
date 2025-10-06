import React from "react";

export default function Blog_Section() {
    return (
        <section className="blog_section layout_padding">
            <div className="container">
                <div className="heading_container">
                    <h2>Latest Blog</h2>
                    <p>
                        There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
                    </p>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="box">
                            <div className="img-box">
                                <img src="images/b1.jpg" alt="" />
                                <div className="date">
                                    <h6>25</h6>
                                    <span>Aug</span>    
                                </div>
                            </div>
                            <div className="detail-box">    
                                <a href="">
                                    <h5>
                                        It is a long established fact that a reader will be distracted
                                    </h5>
                                </a>
                                <p>
                                    There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
                                </p>
                                <a href="">Read More</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="box">
                            <div className="img-box">

                                <img src="images/b2.jpg" alt="" />
                                <div className="date">
                                    <h6>26</h6>
                                    <span>Aug</span>
                                </div>
                            </div>
                            <div className="detail-box">
                                <a href="">
                                    <h5>
                                        It is a long established fact that a reader will be distracted
                                    </h5>
                                </a>
                                <p>
                                    There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
                                </p>
                                <a href="">Read More</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="box">
                            <div className="img-box">
                                <img src="images/b3.jpg" alt="" />
                                <div className="date">
                                    <h6>27</h6>
                                    <span>Aug</span>
                                </div>
                            </div>
                            <div className="detail-box">
                                <a href="">
                                    <h5>
                                        It is a long established fact that a reader will be distracted
                                    </h5>
                                </a>
                                <p>
                                    There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
                                </p>
                                <a href="">Read More</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}