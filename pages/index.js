import React, { useState, useEffect } from 'react';

const NeuroSyncLanding = () => {
    const [isVisible, setIsVisible] = useState({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = document.querySelectorAll('[data-animate]');
        elements.forEach((el) => observer.observe(el));
        
        return () => {
            elements.forEach((el) => observer.unobserve(el));
            observer.disconnect();
        };
    }, []);

    const agents = [
        {
            title: "Агент-Исследователь",
            description: "Собирает материалы из YouTube, статей и аудио, автоматически формирует базу знаний",
            color: "bg-gradient-to-r from-blue-500 to-cyan-500"
        },
        {
            title: "Агент-Писатель", 
            description: "Превращает заметки и идеи в структуру книги: оглавление, главы, черновики",
            color: "bg-gradient-to-r from-purple-500 to-pink-500"
        },
        {
            title: "Агент-Стилист",
            description: "Поддерживает единый авторский голос на протяжении всей работы",
            color: "bg-gradient-to-r from-green-500 to-emerald-500"
        },
        {
            title: "Агент-Проверяющий",
            description: "Отслеживает ошибки, противоречия и нестыковки в тексте",
            color: "bg-gradient-to-r from-orange-500 to-red-500"
        },
        {
            title: "Агент-Оформитель",
            description: "Создаёт обложки и изображения для глав автоматически",
            color: "bg-gradient-to-r from-indigo-500 to-blue-500"
        }
    ];

    const stats = [
        { value: "+50%", label: "Рост продуктивности" },
        { value: "0", label: "Критических ошибок" },
        { value: "40%", label: "Времени освобождено" }
    ];

    const beforeAfter = [
        { 
            metric: "Продуктивность",
            before: "Сильно снижена: до 40% времени уходило на рутину",
            after: "+50% рост, рутинные задачи занимают вдвое меньше времени",
            change: "+50%"
        },
        {
            metric: "Ошибки и нестыковки", 
            before: "Часто приходилось вручную перепроверять сюжет и факты",
            after: "0 критических ошибок благодаря многоуровневой проверке",
            change: "Устранены"
        },
        {
            metric: "Масштабирование",
            before: "Работал над одним проектом, боялся потерять фокус",
            after: "Ведет несколько проектов одновременно без потери качества", 
            change: "Без ограничений"
        }
    ];

    return (
        <>
            <style jsx>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
                .hero-gradient {
                    background: linear-gradient(135deg, #f093fb 0%, #f5576c 25%, #4facfe 50%, #00f2fe 75%, #667eea 100%);
                    background-size: 400% 400%;
                    animation: gradient 15s ease infinite;
                }
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .card-hover {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .card-hover:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                }
            `}</style>

            <div className="min-h-screen bg-white font-inter">
                {/* Header */}
                <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
                    <div className="container mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold text-gray-900">NeuroSync</span>
                            </div>
                            <nav className="hidden md:flex space-x-8">
                                <a href="#solution" className="text-gray-600 hover:text-gray-900 transition-colors">Решение</a>
                                <a href="#results" className="text-gray-600 hover:text-gray-900 transition-colors">Результаты</a>
                                <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">Контакты</a>
                            </nav>
                            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300">
                                Начать проект
                            </button>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="pt-32 pb-20 hero-gradient">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mx-auto text-center" data-animate id="hero">
                            <div className={`transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                                    Как мы освободили писателя от рутины и <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">удвоили</span> его продуктивность
                                </h1>
                                <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto drop-shadow">
                                    Реальная история о том, как AI-система помогла талантливому автору сосредоточиться на творчестве, избавив от 40% рутинных задач
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button className="bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-medium hover:shadow-xl transition-all duration-300 flex items-center justify-center">
                                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z"/>
                                        </svg>
                                        Посмотреть кейс
                                    </button>
                                    <button className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-white hover:text-blue-600 transition-all duration-300">
                                        Обсудить проект
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Problem Section */}
                {/* Остальной лендинг полностью здесь */}
            </div>
        </>
    );
};

export default NeuroSyncLanding;
