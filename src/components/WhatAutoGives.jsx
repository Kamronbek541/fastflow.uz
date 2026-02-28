import React from 'react';
import './WhatAutoGives.css';

const WhatAutoGives = () => {
    return (
        <section className="wag" id="automation">
            {/* AI decorative badge — top-right */}
            <div className="wag__ai-badge">
                <img src="/assets/what_auto_give.png" alt="AI" />
            </div>

            {/* Title */}
            <h2 className="wag__title">
                Что даёт<br />Автоматизация
            </h2>

            {/* Description */}
            <p className="wag__desc">
                Автоматизация — это внедрение цифровых систем, которые берут на себя
                рутинные процессы и объединяют все отделы в единую инфраструктуру.
                <br />
                Продажи, финансы, заявки и коммуникации работают автоматически:
                быстрее, точнее и без постоянного ручного контроля.
            </p>

            {/* CTA */}
            <button className="wag__cta">Подать заявку</button>

            {/* Divider */}
            <div className="wag__divider" />

            {/* Metric cards row */}
            <div className="wag__cards">
                <div className="wag__card">
                    <span className="wag__card-value">–25%</span>
                    <span className="wag__card-label">Снижение<br />операционных затрат</span>
                </div>
                <div className="wag__card">
                    <span className="wag__card-value">$3,200,000+</span>
                    <span className="wag__card-label">Сэкономлено<br />клиентам</span>
                </div>
            </div>

            {/* Caption */}
            <p className="wag__caption">По данным реализованных проектов</p>
        </section>
    );
};

export default WhatAutoGives;
