   // Mock API data - in a real app, this would be fetched from an actual API
        const mockApiData = [
            { id: 1, name: "React", type: "Library", description: "A JavaScript library for building user interfaces", icon: "fab fa-react" },
            { id: 2, name: "Vue.js", type: "Framework", description: "The Progressive JavaScript Framework", icon: "fab fa-vuejs" },
            { id: 3, name: "Angular", type: "Framework", description: "A platform for building mobile and desktop web applications", icon: "fab fa-angular" },
            { id: 4, name: "Node.js", type: "Runtime", description: "JavaScript runtime built on Chrome's V8 JavaScript engine", icon: "fab fa-node-js" },
            { id: 5, name: "TypeScript", type: "Language", description: "JavaScript with syntax for types", icon: "fas fa-code" },
            { id: 6, name: "GraphQL", type: "Query Language", description: "A query language for APIs and a runtime for executing those queries", icon: "fas fa-project-diagram" },
            { id: 7, name: "Docker", type: "Platform", description: "A platform for developing, shipping, and running applications", icon: "fab fa-docker" },
            { id: 8, name: "Kubernetes", type: "Orchestration", description: "An open-source system for automating deployment, scaling, and management of containerized applications", icon: "fas fa-cube" },
            { id: 9, name: "TensorFlow", type: "ML Framework", description: "An open-source machine learning framework", icon: "fas fa-brain" },
            { id: 10, name: "Flutter", type: "SDK", description: "Google's UI toolkit for building natively compiled applications", icon: "fas fa-mobile-alt" },
            { id: 11, name: "Next.js", type: "Framework", description: "The React Framework for Production", icon: "fas fa-layer-group" },
            { id: 12, name: "Svelte", type: "Compiler", description: "A radical new approach to building user interfaces", icon: "fas fa-bolt" },
            { id: 13, name: "Webpack", type: "Bundler", description: "A static module bundler for modern JavaScript applications", icon: "fas fa-box" },
            { id: 14, name: "Jest", type: "Testing", description: "A delightful JavaScript Testing Framework with a focus on simplicity", icon: "fas fa-vial" },
            { id: 15, name: "Express.js", type: "Framework", description: "Fast, unopinionated, minimalist web framework for Node.js", icon: "fas fa-server" }
        ];

        // DOM elements
        const searchInput = document.getElementById('searchInput');
        const suggestionsContainer = document.getElementById('suggestionsContainer');
        const suggestionList = document.getElementById('suggestionList');
        const resultsGrid = document.getElementById('resultsGrid');
        const loadingIndicator = document.getElementById('loadingIndicator');
        const resultsCount = document.getElementById('resultsCount');
        const delayValue = document.getElementById('delayValue');
        const debounceIndicator = document.getElementById('debounceIndicator');

        // Configuration
        let debounceDelay = 500;
        let debounceTimer;
        let searchResults = [];

        // Initialize the app
        function init() {
            // Display initial placeholder results
            displayResults(mockApiData.slice(0, 6));

            // Set up event listeners
            searchInput.addEventListener('input', handleSearchInput);
            searchInput.addEventListener('focus', () => {
                if (searchInput.value.length >= 2) {
                    suggestionsContainer.classList.add('show');
                }
            });

            // Display debounce delay
            delayValue.textContent = debounceDelay;

            // Show initial animation for search container
            setTimeout(() => {
                suggestionsContainer.classList.add('show');
            }, 800);
        }

        // Handle search input with debouncing
        function handleSearchInput(event) {
            const query = event.target.value.trim();

            // Reset debounce timer
            clearTimeout(debounceTimer);

            // Show debounce indicator
            debounceIndicator.style.width = '0%';
            void debounceIndicator.offsetWidth; // Trigger reflow for animation
            debounceIndicator.style.width = '100%';

            // Hide suggestions if query is too short
            if (query.length < 2) {
                suggestionsContainer.classList.remove('show');
                displayResults(mockApiData.slice(0, 6));
                resultsCount.textContent = '0';
                return;
            }

            // Show loading indicator
            loadingIndicator.classList.add('show');

            // Set up debounce timer
            debounceTimer = setTimeout(() => {
                performSearch(query);
            }, debounceDelay);
        }

        // Perform the actual search
        function performSearch(query) {
            // Simulate API call delay
            setTimeout(() => {
                // Filter mock data based on query
                const filteredResults = mockApiData.filter(item =>
                    item.name.toLowerCase().includes(query.toLowerCase()) ||
                    item.type.toLowerCase().includes(query.toLowerCase()) ||
                    item.description.toLowerCase().includes(query.toLowerCase())
                );

                // Update search results
                searchResults = filteredResults;

                // Update UI
                displaySuggestions(filteredResults);
                displayResults(filteredResults);

                // Update results count
                resultsCount.textContent = filteredResults.length;

                // Hide loading indicator
                loadingIndicator.classList.remove('show');

                // Show suggestions container
                suggestionsContainer.classList.add('show');

                // Reset debounce indicator
                debounceIndicator.style.width = '0%';
            }, 300);
        }

        // Display search suggestions
        function displaySuggestions(results) {
            // Clear previous suggestions
            suggestionList.innerHTML = '';

            // Limit to 5 suggestions for better UX
            const suggestionsToShow = results.slice(0, 5);

            if (suggestionsToShow.length === 0) {
                const noResultsItem = document.createElement('li');
                noResultsItem.className = 'suggestion-item';
                noResultsItem.innerHTML = `
                    <i class="suggestion-icon fas fa-exclamation-circle"></i>
                    <span class="suggestion-text">No suggestions found. Try a different search term.</span>
                `;
                suggestionList.appendChild(noResultsItem);
                return;
            }

            // Create suggestion items
            suggestionsToShow.forEach((item, index) => {
                const suggestionItem = document.createElement('li');
                suggestionItem.className = 'suggestion-item';
                suggestionItem.innerHTML = `
                    <i class="suggestion-icon ${item.icon}"></i>
                    <span class="suggestion-text">${item.name}</span>
                    <span class="suggestion-type">${item.type}</span>
                `;

                // Add animation delay for staggered appearance
                suggestionItem.style.animationDelay = `${index * 0.1}s`;

                // Add click event to populate search input
                suggestionItem.addEventListener('click', () => {
                    searchInput.value = item.name;
                    performSearch(item.name);
                });

                suggestionList.appendChild(suggestionItem);
            });
        }

        // Display search results
        function displayResults(results) {
            // Clear previous results
            resultsGrid.innerHTML = '';

            if (results.length === 0) {
                const noResultsCard = document.createElement('div');
                noResultsCard.className = 'result-card animate-in';
                noResultsCard.innerHTML = `
                    <div class="result-header">
                        <h4 class="result-name">No Results Found</h4>
                    </div>
                    <p class="result-description">Try adjusting your search terms to find what you're looking for.</p>
                `;
                resultsGrid.appendChild(noResultsCard);
                return;
            }

            // Create result cards
            results.forEach((item, index) => {
                const resultCard = document.createElement('div');
                resultCard.className = 'result-card';
                resultCard.innerHTML = `
                    <div class="result-header">
                        <i class="${item.icon}" style="font-size: 1.5rem; color: #00b4db;"></i>
                        <span class="result-type">${item.type}</span>
                    </div>
                    <h4 class="result-name">${item.name}</h4>
                    <p class="result-description">${item.description}</p>
                `;

                // Add staggered animation
                setTimeout(() => {
                    resultCard.classList.add('animate-in');
                }, index * 100);

                // Add click effect
                resultCard.addEventListener('click', () => {
                    resultCard.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        resultCard.style.transform = '';
                    }, 300);

                    // For demo purposes, show an alert
                    alert(`Selected: ${item.name}\n${item.description}`);
                });

                resultsGrid.appendChild(resultCard);
            });
        }

        // Initialize the app when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);