import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <div className="hero-wrapper">
            <section className="hero-card">
                <div className="hero-background">
                    <img src="/assets/bg_first_page.png" alt="Office Background" />
                    <div className="hero-overlay"></div>
                </div>

                <div className="hero-content container">
                    <h1 className="hero-title animate-fade-in delay-1">
                        <span className="block-white">Автоматизация</span>
                        <div className="title-row">
                            <span className="block-white">Бизнеса</span>
                            <span className="pill-accent">
                                под  Ключ
                            </span>
                        </div>
                    </h1>

                    <p className="hero-subtitle animate-fade-in delay-2">
                        Мы внедряем системы, которые работают вместо ручной рутины.
                        <br />
                        Автоматизируем процессы, ускоряем операции и строим цифровую инфраструктуру роста
                    </p>

                    <button className="cta-button animate-fade-in delay-3">
                        Оставить заявку
                    </button>
                </div>

                <div className="hero-metrics container animate-fade-in delay-3">
                    <div className="metric-pill">
                        <span className="metric-value">+40%</span>
                        <span className="metric-label">Рост операционной <br />эффективности</span>
                    </div>
                    <div className="metric-pill">
                        <span className="metric-value">до 70%</span>
                        <span className="metric-label">Сокращение <br />ручной работы</span>
                    </div>
                    <div className="metric-pill">
                        <span className="metric-value">24/7</span>
                        <span className="metric-label">Работы бизнеса <br />на автопилоте</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Hero;
