import React, { useState } from "react";
import "../App.css";

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
        {
            question: "What is AstraFlix?",
            answer:
                "AstraFlix is a premium OTT streaming platform offering movies, web series, and exclusive Astra Originals from around the world."
        },
        {
            question: "How much does AstraFlix cost?",
            answer:
                "You can enjoy AstraFlix with our flexible subscription plans starting at just $5.99 per month. Annual and student discounts are available too!"
        },
        {
            question: "Can I watch AstraFlix offline?",
            answer:
                "Yes! You can download movies and series to watch offline on mobile and tablet devices using the AstraFlix app."
        },
        {
            question: "Which devices support AstraFlix?",
            answer:
                "AstraFlix supports smart TVs, Android, iOS, web browsers, Fire TV Stick, and gaming consoles."
        },
        {
            question: "Is there a free trial available?",
            answer:
                "Yes! New users can enjoy a 7-day free trial before choosing a plan."
        }
    ];

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="faq-section">
            <h2 className="faq-title" id="FAQ">Frequently Asked Questions</h2>
            <div className="faq-container">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className={`faq-item ${activeIndex === index ? "active" : ""}`}
                        onClick={() => toggleFAQ(index)}
                    >
                        <div className="faq-question">
                            {faq.question}
                            <span className="faq-icon">{activeIndex === index ? "−" : "+"}</span>
                        </div>
                        {activeIndex === index && <div className="faq-answer">{faq.answer}</div>}
                    </div>
                ))}
            </div>
            <div className="mail">
                <h4 id="mem">Ready to watch? Enter your email to create or restart your membership.</h4>
                <div className="mid">
                    <input id="ma" type="text" placeholder="Email id..."/>
                    <button id="mbtn">GET STARTED &#8669; </button>

                </div>
            </div>
        </div>
    );
};

export default FAQ;
