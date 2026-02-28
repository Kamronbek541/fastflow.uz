import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header container animate-fade-in">
            <div className="header-left">
                <img src="/assets/logo.svg" alt="FastFlow" className="logo-icon" />
                <span className="logo-text">FastFlow</span>
            </div>

            <nav className="header-center">
                <div className="nav-pill">
                    <a href="#about" className="nav-item">О нас</a>
                    <a href="#automation" className="nav-item active">Автоматизация</a>
                    <a href="#services" className="nav-item">Услуги</a>
                    <a href="#process" className="nav-item">Процесс</a>
                    <a href="#contacts" className="nav-item">Контакты</a>
                </div>
            </nav>

            <div className="header-right">
                <div className="lang-switcher">
                    <span className="lang-item active">RU</span>
                    <span className="lang-item">UZ</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
