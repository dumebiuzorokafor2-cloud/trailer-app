// Movie Trailer App JavaScript
class MovieTrailerApp {
    constructor() {
        this.movies = [];
        this.filteredMovies = [];
        this.currentPage = 1;
        this.moviesPerPage = 6;
        this.currentCategory = 'all';
        this.searchTerm = '';
        
        this.initializeApp();
        this.loadSampleMovies();
    }

    initializeApp() {
        this.bindEvents();
        this.initializeNavigation();
    }

    bindEvents() {
        // Navigation toggle
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Search functionality
        const searchBtn = document.getElementById('search-btn');
        const searchInput = document.getElementById('search-input');
        
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', () => this.handleSearch());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleSearch();
            });
            searchInput.addEventListener('input', this.debounce(() => this.handleSearch(), 300));
        }

        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleFilter(e.target.dataset.category);
            });
        });

        // Load more button
        const loadMoreBtn = document.getElementById('load-more-btn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => this.loadMoreMovies());
        }

        // Modal functionality
        const modal = document.getElementById('video-modal');
        const modalClose = document.getElementById('modal-close');
        
        if (modal && modalClose) {
            modalClose.addEventListener('click', () => this.closeModal());
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal();
            });
        }

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });

        // Smooth scrolling for navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                // Close mobile menu
                document.querySelector('.nav-menu').classList.remove('active');
            });
        });
    }

    initializeNavigation() {
        // Add scroll effect to header
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (header) {
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(10, 14, 39, 0.98)';
                } else {
                    header.style.background = 'rgba(10, 14, 39, 0.95)';
                }
            }
        });
    }

    loadSampleMovies() {
        // Sample movie data with trailer URLs (using sample videos)
        this.movies = [
            {
                id: 1,
                title: "Avengers: Endgame",
                year: "2019",
                genre: "action",
                rating: "PG-13",
                poster: "https://images.unsplash.com/photo-1518894781321-630e638d0742?w=400&h=600&fit=crop",
                description: "After the devastating events of Avengers: Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
                id: 10,
                title: "Breaking Bad",
                year: "2019",
                genre: "action",
                rating: "PG-13",
                poster: "Breaking Bad.WEBP",
                description: "Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family/s financial future at any cost as he enters the dangerous world of drugs and crime.Vince Gilligan Creator",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/https://youtu.be/XZ8daibM3AE"
            },
            {
                id: 1,
                title: "Avengers: Endgame",
                year: "2019",
                genre: "action",
                rating: "PG-13",
                poster: "https://images.unsplash.com/photo-1518894781321-630e638d0742?w=400&h=600&fit=crop",
                description: "After the devastating events of Avengers: Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
                id: 1,
                title: "Avengers: Endgame",
                year: "2019",
                genre: "action",
                rating: "PG-13",
                poster: "https://images.unsplash.com/photo-1518894781321-630e638d0742?w=400&h=600&fit=crop",
                description: "After the devastating events of Avengers: Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
                id: 2,
                title: "The Dark Knight",
                year: "2008",
                genre: "action",
                rating: "PG-13",
                poster: "https://images.unsplash.com/photo-1489599005989-82d5ec12c610?w=400&h=600&fit=crop",
                description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
                id: 3,
                title: "Inception",
                year: "2010",
                genre: "sci-fi",
                rating: "PG-13",
                poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
                description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
                id: 4,
                title: "Deadpool",
                year: "2016",
                genre: "comedy",
                rating: "R",
                poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
                description: "A wisecracking mercenary gets experimented on and becomes immortal but ugly, and sets out to track down the man who ruined his looks.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            },
            {
                id: 5,
                title: "Interstellar",
                year: "2014",
                genre: "sci-fi",
                rating: "PG-13",
                poster: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=600&fit=crop",
                description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
                id: 6,
                title: "The Conjuring",
                year: "2013",
                genre: "horror",
                rating: "R",
                poster: "https://images.unsplash.com/photo-1509909756405-be0199881695?w=400&h=600&fit=crop",
                description: "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
            },
            {
                id: 7,
                title: "La La Land",
                year: "2016",
                genre: "drama",
                rating: "PG-13",
                poster: "https://images.unsplash.com/photo-1489599005989-82d5ec12c610?w=400&h=600&fit=crop",
                description: "A jazz musician and an aspiring actress meet and fall in love in Los Angeles while pursuing their dreams.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
                id: 8,
                title: "Mad Max: Fury Road",
                year: "2015",
                genre: "action",
                rating: "R",
                poster: "https://images.unsplash.com/photo-1518894781321-630e638d0742?w=400&h=600&fit=crop",
                description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            },
            {
                id: 9,
                title: "Spider-Man: Into the Spider-Verse",
                year: "2018",
                genre: "action",
                rating: "PG",
                poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
                description: "Teen Miles Morales becomes Spider-Man of his reality, crossing his path with five counterparts from other dimensions.",
                trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4"
            }
        ];

        this.filteredMovies = [...this.movies];
        this.renderMovies();
    }

    handleSearch() {
        const searchInput = document.getElementById('search-input');
        this.searchTerm = searchInput.value.toLowerCase().trim();
        this.currentPage = 1;
        this.filterMovies();
    }

    handleFilter(category) {
        // Update filter button states
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        
        this.currentCategory = category;
        this.currentPage = 1;
        this.filterMovies();
    }

    filterMovies() {
        let filtered = [...this.movies];

        // Filter by category
        if (this.currentCategory !== 'all') {
            filtered = filtered.filter(movie => movie.genre === this.currentCategory);
        }

        // Filter by search term
        if (this.searchTerm) {
            filtered = filtered.filter(movie => 
                movie.title.toLowerCase().includes(this.searchTerm) ||
                movie.description.toLowerCase().includes(this.searchTerm) ||
                movie.genre.toLowerCase().includes(this.searchTerm) ||
                movie.year.includes(this.searchTerm)
            );
        }

        this.filteredMovies = filtered;
        this.renderMovies();
    }

    renderMovies() {
        const moviesGrid = document.getElementById('movies-grid');
        const loadMoreBtn = document.getElementById('load-more-btn');
        
        if (!moviesGrid) return;

        const startIndex = 0;
        const endIndex = this.currentPage * this.moviesPerPage;
        const moviesToShow = this.filteredMovies.slice(startIndex, endIndex);

        if (moviesToShow.length === 0) {
            moviesGrid.innerHTML = `
                <div class="no-results">
                    <h3>No movies found</h3>
                    <p>Try adjusting your search or filter criteria.</p>
                </div>
            `;
            loadMoreBtn.style.display = 'none';
            return;
        }

        moviesGrid.innerHTML = moviesToShow.map(movie => this.createMovieCard(movie)).join('');
        
        // Show/hide load more button
        if (loadMoreBtn) {
            loadMoreBtn.style.display = endIndex >= this.filteredMovies.length ? 'none' : 'block';
        }

        // Add event listeners to play buttons
        this.addPlayButtonListeners();
    }

    createMovieCard(movie) {
        return `
            <div class="movie-card" data-movie-id="${movie.id}">
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <div class="movie-meta">
                        <span class="movie-year">${movie.year}</span>
                        <span class="movie-rating">${movie.rating}</span>
                        <span class="movie-genre">${movie.genre.charAt(0).toUpperCase() + movie.genre.slice(1)}</span>
                    </div>
                    <p class="movie-description">${this.truncateText(movie.description, 120)}</p>
                    <button class="play-button" data-movie-id="${movie.id}">
                        <i class="fas fa-play"></i>
                        Watch Trailer
                    </button>
                </div>
            </div>
        `;
    }

    addPlayButtonListeners() {
        const playButtons = document.querySelectorAll('.play-button');
        playButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const movieId = parseInt(btn.dataset.movieId);
                this.playTrailer(movieId);
            });
        });

        // Also add click listeners to movie cards
        const movieCards = document.querySelectorAll('.movie-card');
        movieCards.forEach(card => {
            card.addEventListener('click', () => {
                const movieId = parseInt(card.dataset.movieId);
                this.playTrailer(movieId);
            });
        });
    }

    playTrailer(movieId) {
        const movie = this.movies.find(m => m.id === movieId);
        if (!movie) return;

        const modal = document.getElementById('video-modal');
        const video = document.getElementById('trailer-video');
        const videoSource = document.getElementById('video-source');
        const modalTitle = document.getElementById('modal-movie-title');
        const modalDescription = document.getElementById('modal-movie-description');
        const modalYear = document.getElementById('modal-movie-year');
        const modalRating = document.getElementById('modal-movie-rating');
        const modalGenre = document.getElementById('modal-movie-genre');

        if (!modal || !video || !videoSource) return;

        // Update modal content
        videoSource.src = movie.trailerUrl;
        modalTitle.textContent = movie.title;
        modalDescription.textContent = movie.description;
        modalYear.textContent = movie.year;
        modalRating.textContent = movie.rating;
        modalGenre.textContent = movie.genre.charAt(0).toUpperCase() + movie.genre.slice(1);

        // Load and show modal
        video.load();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Auto-play video
        video.play().catch(error => {
            console.log('Auto-play was prevented:', error);
        });
    }

    closeModal() {
        const modal = document.getElementById('video-modal');
        const video = document.getElementById('trailer-video');
        
        if (modal && video) {
            modal.classList.remove('active');
            video.pause();
            video.currentTime = 0;
            document.body.style.overflow = 'auto';
        }
    }

    loadMoreMovies() {
        this.currentPage++;
        this.renderMovies();
    }

    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MovieTrailerApp();
});

// Add some utility functions for enhanced UX
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/400x600/667eea/ffffff?text=Movie+Poster';
            this.style.opacity = '1';
        });
    });

    // Add intersection observer for animations
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe movie cards when they're rendered
        setTimeout(() => {
            const movieCards = document.querySelectorAll('.movie-card');
            movieCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        }, 100);
    }

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        const activeElement = document.activeElement;
        
        // Arrow key navigation for movie cards
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const movieCards = document.querySelectorAll('.movie-card');
            const currentIndex = Array.from(movieCards).indexOf(activeElement);
            
            if (currentIndex !== -1) {
                e.preventDefault();
                let nextIndex;
                
                if (e.key === 'ArrowRight') {
                    nextIndex = (currentIndex + 1) % movieCards.length;
                } else {
                    nextIndex = (currentIndex - 1 + movieCards.length) % movieCards.length;
                }
                
                movieCards[nextIndex].focus();
            }
        }
        
        // Enter key to play trailer
        if (e.key === 'Enter' && activeElement.classList.contains('movie-card')) {
            activeElement.click();
        }
    });

    // Make movie cards focusable
    setTimeout(() => {
        const movieCards = document.querySelectorAll('.movie-card');
        movieCards.forEach(card => {
            card.tabIndex = 0;
        });
    }, 100);
});