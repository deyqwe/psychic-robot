document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    
    const articles = [
        {
            id: 1,
            title: '极简主义设计的七条核心原则',
            category: '设计',
            categoryKey: 'design',
            date: '2024年12月14日',
            views: 2534,
            summary: '极简不是简单的删减，而是在众多可能性中做出最精准的选择。本文分享我在设计实践中总结的七条核心原则，帮助你在创作中找到属于自己的克制美学。',
            tags: ['设计理论', '美学思考']
        },
        {
            id: 2,
            title: '如何建立高效的间歇性日记系统',
            category: '生活',
            categoryKey: 'life',
            date: '2024年12月12日',
            views: 1892,
            summary: '不是每天都要写，而是让日记成为你思考的延伸。我用三个简单的问题和每周一次的深度回顾，建立起属于自己的知识沉淀体系。',
            tags: ['日记', '知识管理']
        },
        {
            id: 3,
            title: '从零理解现代前端状态管理方案',
            category: '技术',
            categoryKey: 'tech',
            date: '2024年12月10日',
            views: 3210,
            summary: 'Redux、Zustand、Jotai... 状态管理的选择让人眼花缭乱。本文从核心概念出发，带你理解各种方案的适用场景，不再盲目追新。',
            tags: ['前端', 'React', '状态管理']
        },
        {
            id: 4,
            title: '阅读是一座随身携带的避难所',
            category: '阅读',
            categoryKey: 'reading',
            date: '2024年12月8日',
            views: 1456,
            summary: '今年读完了52本书，却发现自己真正记住的不到一半。于是开始尝试主题阅读法，让知识真正形成网络，而不只是零散的印象。',
            tags: ['读书', '学习方法']
        },
        {
            id: 5,
            title: '深夜独处：与自己对话的时刻',
            category: '生活',
            categoryKey: 'life',
            date: '2024年12月6日',
            views: 2108,
            summary: '关掉手机，关闭所有社交软件。在这个信息过载的时代，我重新发现了独处的价值——那是一种让思绪沉淀、与内心和解的能力。',
            tags: ['生活方式', '内心成长']
        },
        {
            id: 6,
            title: '用CSS Grid实现报纸式排版',
            category: '技术',
            categoryKey: 'tech',
            date: '2024年12月4日',
            views: 1876,
            summary: '当Grid布局遇上经典报纸排版，会碰撞出怎样的火花？本文通过实际案例，展示如何用现代CSS技术重现那些令人惊叹的版式设计。',
            tags: ['CSS', '排版设计']
        },
        {
            id: 7,
            title: '设计系统的价值与落地实践',
            category: '设计',
            categoryKey: 'design',
            date: '2024年12月2日',
            views: 2245,
            summary: '从原子设计到Design Token，建立一套可持续的设计系统需要考虑哪些因素？结合实际项目经验，聊聊如何让设计与开发真正协同工作。',
            tags: ['设计系统', '团队协作']
        },
        {
            id: 8,
            title: '那些影响我人生轨迹的阅读',
            category: '阅读',
            categoryKey: 'reading',
            date: '2024年11月30日',
            views: 1678,
            summary: '书不会改变命运，但会改变你看世界的方式。分享五本对我影响最深的书，它们在我人生的转折点上给了我不同的视角。',
            tags: ['读书笔记', '人生感悟']
        }
    ];

    class ThemeModule {
        constructor() {
            this.themeToggle = document.getElementById('themeToggle');
            this.init();
        }

        init() {
            const savedTheme = localStorage.getItem('theme') || 'light';
            this.setTheme(savedTheme);
            
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
        }

        toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            this.setTheme(newTheme);
        }
    }

    class CarouselModule {
        constructor() {
            this.track = document.getElementById('carouselTrack');
            this.slides = this.track.querySelectorAll('.carousel-slide');
            this.indicators = document.querySelectorAll('.indicator');
            this.prevBtn = document.getElementById('carouselPrev');
            this.nextBtn = document.getElementById('carouselNext');
            this.currentIndex = 0;
            this.autoplayInterval = null;
            this.autoplayDelay = 5000;
            
            this.init();
        }

        init() {
            this.prevBtn.addEventListener('click', () => this.prev());
            this.nextBtn.addEventListener('click', () => this.next());
            
            this.indicators.forEach((indicator, index) => {
                indicator.addEventListener('click', () => this.goTo(index));
            });

            this.startAutoplay();
            
            this.track.addEventListener('mouseenter', () => this.stopAutoplay());
            this.track.addEventListener('mouseleave', () => this.startAutoplay());
        }

        updateSlides() {
            this.slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === this.currentIndex);
            });
            
            this.indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === this.currentIndex);
            });
        }

        next() {
            this.currentIndex = (this.currentIndex + 1) % this.slides.length;
            this.updateSlides();
        }

        prev() {
            this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
            this.updateSlides();
        }

        goTo(index) {
            this.currentIndex = index;
            this.updateSlides();
        }

        startAutoplay() {
            this.stopAutoplay();
            this.autoplayInterval = setInterval(() => this.next(), this.autoplayDelay);
        }

        stopAutoplay() {
            if (this.autoplayInterval) {
                clearInterval(this.autoplayInterval);
                this.autoplayInterval = null;
            }
        }
    }

    class ArticleModule {
        constructor(articles) {
            this.articles = articles;
            this.container = document.getElementById('articlesContainer');
            this.filterBtns = document.querySelectorAll('.filter-btn');
            this.currentCategory = 'all';
            
            this.init();
        }

        init() {
            this.renderArticles(this.articles);
            this.setupFilters();
            this.setupIntersectionObserver();
        }

        renderArticles(articles) {
            this.container.innerHTML = articles.map((article, index) => `
                <article class="article-card" style="transition-delay: ${index * 0.05}s" data-category="${article.categoryKey}">
                    <div class="article-meta">
                        <span class="article-category">${article.category}</span>
                        <span class="article-date">${article.date}</span>
                        <span class="article-views">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                            ${article.views.toLocaleString()}
                        </span>
                    </div>
                    <h3 class="article-title">${article.title}</h3>
                    <p class="article-summary">${article.summary}</p>
                    <div class="article-footer">
                        <div class="article-tags">
                            ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join('')}
                        </div>
                        <a href="#" class="read-more">
                            阅读全文
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </a>
                    </div>
                </article>
            `).join('');
        }

        setupFilters() {
            this.filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const category = btn.dataset.category;
                    this.currentCategory = category;
                    
                    this.filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    this.filterArticles(category);
                });
            });
        }

        filterArticles(category) {
            const filtered = category === 'all' 
                ? this.articles 
                : this.articles.filter(a => a.categoryKey === category);
            
            this.renderArticles(filtered);
            
            setTimeout(() => {
                this.container.querySelectorAll('.article-card').forEach(card => {
                    card.classList.add('visible');
                });
            }, 50);
        }

        setupIntersectionObserver() {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                        }
                    });
                },
                { threshold: 0.1 }
            );

            const observeElements = () => {
                document.querySelectorAll('.article-card, .sidebar-widget').forEach(el => {
                    observer.observe(el);
                });
            };

            setTimeout(observeElements, 100);
        }
    }

    class SearchModule {
        constructor(articles, articleModule) {
            this.searchInput = document.getElementById('searchInput');
            this.searchBtn = document.getElementById('searchBtn');
            this.articles = articles;
            this.articleModule = articleModule;
            
            this.init();
        }

        init() {
            this.searchInput.addEventListener('input', () => this.handleSearch());
            this.searchBtn.addEventListener('click', () => this.handleSearch());
            
            this.searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch();
                }
            });
        }

        handleSearch() {
            const query = this.searchInput.value.trim().toLowerCase();
            
            if (!query) {
                this.articleModule.filterArticles(this.articleModule.currentCategory);
                return;
            }

            const filtered = this.articles.filter(article => 
                article.title.toLowerCase().includes(query) ||
                article.summary.toLowerCase().includes(query) ||
                article.tags.some(tag => tag.toLowerCase().includes(query))
            );

            this.articleModule.renderArticles(filtered);
            
            setTimeout(() => {
                document.querySelectorAll('.article-card').forEach(card => {
                    card.classList.add('visible');
                });
            }, 50);
        }
    }

    class NavbarModule {
        constructor() {
            this.navbar = document.getElementById('navbar');
            this.mobileMenuBtn = document.getElementById('mobileMenuBtn');
            this.navLinks = document.getElementById('navLinks');
            
            this.init();
        }

        init() {
            window.addEventListener('scroll', () => this.handleScroll());
            this.mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }

        handleScroll() {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }

        toggleMobileMenu() {
            this.navLinks.classList.toggle('active');
            
            const icon = this.mobileMenuBtn.querySelector('i');
            if (this.navLinks.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
        }
    }

    class App {
        constructor() {
            this.init();
        }

        init() {
            new ThemeModule();
            new CarouselModule();
            new NavbarModule();
            
            const articleModule = new ArticleModule(articles);
            new SearchModule(articles, articleModule);
            
            document.body.style.opacity = '1';
        }
    }

    new App();
});
