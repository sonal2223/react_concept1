import React from 'react';

const Accordian = ({ id, title, content }) => {
    return (
        <div>
            <div className="accordion" id={`accordion-${id}`}>
                <div className="accordion-item">

                    <h2 className="accordion-header">
                        <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapse-${id}`}
                            aria-expanded="false"
                            aria-controls={`collapse-${id}`}
                        >
                            {title}
                        </button>
                    </h2>

                    <div
                        id={`collapse-${id}`}
                        className="accordion-collapse collapse"
                    >
                        <div className="accordion-body">
                            <p>{content}</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Accordian;