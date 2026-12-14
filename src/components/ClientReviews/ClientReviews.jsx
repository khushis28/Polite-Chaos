"use client";
import "./ClientReviews.css";
import { clientReviewsData } from "./clientReviewsData.js";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ClientReviews = () => {
    const clientReviewsContainerRef = useRef(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(min-width: 1000px)", () => {
                const reviewCards = gsap.utils.toArray(".review-card");
                const cardContainers = gsap.utils.toArray(".review-card-container");

                cardContainers.forEach((cardContainer, index) => {
                    const rotation = index % 2 === 0 ? 3 : -3;
                    gsap.set(cardContainer, { rotation });
                });

                const scrollTriggerInstance = [];
                const lastCard = reviewCards[reviewCards.length - 1];

                const delayedCall = gsap.delayedCall(0.1, () => {
                    reviewCards.forEach((card, index) => {
                        if (index < reviewCards.length - 1 && lastCard) {
                            const pinTrigger = ScrollTrigger.create({
                                trigger: card,
                                start: "top top",
                                endTrigger: lastCard,
                                end: "top top",
                                pin: true,
                                pinSpacing: false,
                                scrub: 1,
                            });
                            scrollTriggerInstance.push(pinTrigger);
                        }

                        if (index < reviewCards.length - 1 && reviewCards[index + 1]) {
                            const nextTrigger = ScrollTrigger.create({
                                trigger: reviewCards[index + 1],
                                start: "top bottom",
                                end: "top top",
                            });
                            scrollTriggerInstance.push(nextTrigger);
                        }
                    });
                });

                const refreshHandler = () => {
                    ScrollTrigger.refresh();
                };
                const onLoad = () => ScrollTrigger.refresh();

                window.addEventListener("orientationchange", refreshHandler);
                window.addEventListener("load", onLoad, { passive: true });

                return () => {
                    delayedCall.kill();
                    scrollTriggerInstance.forEach((trigger) => trigger.kill());
                    window.removeEventListener("orientationchange", refreshHandler);
                    window.removeEventListener("load", onLoad);
                };
            });

            mm.add("(max-width: 999px)", () => {
                const reviewCards = gsap.utils.toArray(".review-card");
                const cardContainers = gsap.utils.toArray(".review-card-container");

                reviewCards.forEach((card) => {
                    if (card) gsap.set(card, { clearProps: "all" });
                });
                cardContainers.forEach((cardContainer) => {
                    if (cardContainer) gsap.set(cardContainer, { clearProps: "all" });
                });

                ScrollTrigger.refresh();

                const refreshHandler = () => {
                    ScrollTrigger.refresh();
                };
                const onLoad = () => ScrollTrigger.refresh();

                window.addEventListener("orientationchange", refreshHandler);
                window.addEventListener("load", onLoad, { passive: true });

                return () => {
                    window.removeEventListener("orientationchange", refreshHandler);
                    window.removeEventListener("load", onLoad);
                };
            });

            return () => {
                mm.revert();
            };
        },
        { scope: clientReviewsContainerRef }
    );

    return (
        <div className="client-reviews" ref={clientReviewsContainerRef}>
            {clientReviewsData.map((item, index) => (
                <div className="review-card" key={index}>
                    <div className="review-card-container" id={`review-card-${index + 1}`}>
                        <div className="review-card-content">
                            <div className="review-card-content-wrapper">
                                <h3 className="review-card-text-lg">{item.review}</h3>
                                <div className="review-card-client-info">
                                    <p className="review-card-client cap">{item.clientName}</p>
                                    <p className="review-card-client-company sm">{item.clientCompany}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ClientReviews;