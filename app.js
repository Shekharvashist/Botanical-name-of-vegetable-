// Vegetable Learning Hub - Interactive JavaScript Application

// Vegetable data
const vegetables = [
  {"name": "Onion", "botanical": "Allium cepa", "family": "Amaryllidaceae", "chromosomes": "16"},
  {"name": "Garlic", "botanical": "Allium sativum", "family": "Amaryllidaceae", "chromosomes": "16"},
  {"name": "Leek", "botanical": "Allium ampeloprasum var. porrum", "family": "Amaryllidaceae", "chromosomes": "32"},
  {"name": "Welsh onion", "botanical": "Allium fistulosum", "family": "Amaryllidaceae", "chromosomes": "16"},
  {"name": "Shallot", "botanical": "Allium cepa var. aggregatum", "family": "Amaryllidaceae", "chromosomes": "16"},
  {"name": "Chive", "botanical": "Allium schoenoprasum", "family": "Amaryllidaceae", "chromosomes": "16"},
  {"name": "Asparagus", "botanical": "Asparagus officinalis", "family": "Liliaceae", "chromosomes": "20"},
  {"name": "Yam", "botanical": "Dioscorea alata", "family": "Dioscoreaceae", "chromosomes": "40"},
  {"name": "Sweet Corn", "botanical": "Zea mays var. saccharata", "family": "Poaceae", "chromosomes": "20"},
  {"name": "Beet/Beetroot", "botanical": "Beta vulgaris var. crassa", "family": "Chenopodiaceae", "chromosomes": "18"},
  {"name": "Swiss Chard", "botanical": "Beta vulgaris var. cicla", "family": "Chenopodiaceae", "chromosomes": "18"},
  {"name": "Spinach", "botanical": "Spinacia oleracea", "family": "Chenopodiaceae", "chromosomes": "12"},
  {"name": "Sweet Potato", "botanical": "Ipomoea batatas", "family": "Convolvulaceae", "chromosomes": "90"},
  {"name": "Water Spinach", "botanical": "Ipomoea aquatica", "family": "Convolvulaceae", "chromosomes": "30"},
  {"name": "Cabbage", "botanical": "Brassica oleracea var. capitata", "family": "Brassicaceae", "chromosomes": "18"},
  {"name": "Cauliflower", "botanical": "Brassica oleracea var. botrytis", "family": "Brassicaceae", "chromosomes": "18"},
  {"name": "Broccoli", "botanical": "Brassica oleracea var. italica", "family": "Brassicaceae", "chromosomes": "18"},
  {"name": "Brussels Sprouts", "botanical": "Brassica oleracea var. gemmifera", "family": "Brassicaceae", "chromosomes": "18"},
  {"name": "Kale", "botanical": "Brassica oleracea var. acephala", "family": "Brassicaceae", "chromosomes": "18"},
  {"name": "Kohlrabi", "botanical": "Brassica oleracea var. gongylodes", "family": "Brassicaceae", "chromosomes": "18"},
  {"name": "Turnip", "botanical": "Brassica rapa var. rapifera", "family": "Brassicaceae", "chromosomes": "20"},
  {"name": "Chinese Cabbage", "botanical": "Brassica rapa var. pekinensis", "family": "Brassicaceae", "chromosomes": "20"},
  {"name": "Pak Choi", "botanical": "Brassica rapa var. chinensis", "family": "Brassicaceae", "chromosomes": "20"},
  {"name": "Mustard Greens", "botanical": "Brassica juncea", "family": "Brassicaceae", "chromosomes": "36"},
  {"name": "Radish", "botanical": "Raphanus sativus", "family": "Brassicaceae", "chromosomes": "18"},
  {"name": "Watercress", "botanical": "Nasturtium officinale", "family": "Brassicaceae", "chromosomes": "32"},
  {"name": "Garden Cress", "botanical": "Lepidium sativum", "family": "Brassicaceae", "chromosomes": "16"},
  {"name": "Horseradish", "botanical": "Armoracia rusticana", "family": "Brassicaceae", "chromosomes": "32"},
  {"name": "Rutabaga", "botanical": "Brassica napus var. napobrassica", "family": "Brassicaceae", "chromosomes": "38"},
  {"name": "Cucumber", "botanical": "Cucumis sativus", "family": "Cucurbitaceae", "chromosomes": "14"},
  {"name": "Pumpkin", "botanical": "Cucurbita maxima", "family": "Cucurbitaceae", "chromosomes": "40"},
  {"name": "Summer Squash", "botanical": "Cucurbita pepo", "family": "Cucurbitaceae", "chromosomes": "40"},
  {"name": "Winter Squash", "botanical": "Cucurbita moschata", "family": "Cucurbitaceae", "chromosomes": "40"},
  {"name": "Zucchini", "botanical": "Cucurbita pepo", "family": "Cucurbitaceae", "chromosomes": "40"},
  {"name": "Watermelon", "botanical": "Citrullus lanatus", "family": "Cucurbitaceae", "chromosomes": "22"},
  {"name": "Muskmelon", "botanical": "Cucumis melo", "family": "Cucurbitaceae", "chromosomes": "24"},
  {"name": "Bitter Gourd", "botanical": "Momordica charantia", "family": "Cucurbitaceae", "chromosomes": "22"},
  {"name": "Bottle Gourd", "botanical": "Lagenaria siceraria", "family": "Cucurbitaceae", "chromosomes": "22"},
  {"name": "Snake Gourd", "botanical": "Trichosanthes cucumerina", "family": "Cucurbitaceae", "chromosomes": "22"},
  {"name": "Ridge Gourd", "botanical": "Luffa acutangula", "family": "Cucurbitaceae", "chromosomes": "26"},
  {"name": "Sponge Gourd", "botanical": "Luffa aegyptiaca", "family": "Cucurbitaceae", "chromosomes": "26"},
  {"name": "Pointed Gourd", "botanical": "Trichosanthes dioica", "family": "Cucurbitaceae", "chromosomes": "22"},
  {"name": "Chayote", "botanical": "Sechium edule", "family": "Cucurbitaceae", "chromosomes": "28"},
  {"name": "Lettuce", "botanical": "Lactuca sativa", "family": "Asteraceae", "chromosomes": "18"},
  {"name": "Endive", "botanical": "Cichorium endiva", "family": "Asteraceae", "chromosomes": "18"},
  {"name": "Chicory", "botanical": "Cichorium intybus", "family": "Asteraceae", "chromosomes": "18"},
  {"name": "Globe Artichoke", "botanical": "Cynara scolymus", "family": "Asteraceae", "chromosomes": "34"},
  {"name": "Jerusalem Artichoke", "botanical": "Helianthus tuberosus", "family": "Asteraceae", "chromosomes": "102"},
  {"name": "Dandelion", "botanical": "Taraxacum officinale", "family": "Asteraceae", "chromosomes": "24"},
  {"name": "Cassava", "botanical": "Manihot esculenta", "family": "Euphorbiaceae", "chromosomes": "36"},
  {"name": "Common Bean", "botanical": "Phaseolus vulgaris", "family": "Fabaceae", "chromosomes": "22"},
  {"name": "Lima Bean", "botanical": "Phaseolus lunatus", "family": "Fabaceae", "chromosomes": "22"},
  {"name": "Scarlet Runner Bean", "botanical": "Phaseolus coccineus", "family": "Fabaceae", "chromosomes": "22"},
  {"name": "Garden Pea", "botanical": "Pisum sativum", "family": "Fabaceae", "chromosomes": "14"},
  {"name": "Chickpea", "botanical": "Cicer arietinum", "family": "Fabaceae", "chromosomes": "16"},
  {"name": "Cowpea", "botanical": "Vigna unguiculata", "family": "Fabaceae", "chromosomes": "22"},
  {"name": "Black-eyed Pea", "botanical": "Vigna unguiculata", "family": "Fabaceae", "chromosomes": "22"},
  {"name": "Mung Bean", "botanical": "Vigna radiata", "family": "Fabaceae", "chromosomes": "22"},
  {"name": "Black Gram", "botanical": "Vigna mungo", "family": "Fabaceae", "chromosomes": "22"},
  {"name": "Cluster Bean", "botanical": "Cyamopsis tetragonoloba", "family": "Fabaceae", "chromosomes": "14"},
  {"name": "Fenugreek", "botanical": "Trigonella foenum-graecum", "family": "Fabaceae", "chromosomes": "16"},
  {"name": "Fava Bean", "botanical": "Vicia faba", "family": "Fabaceae", "chromosomes": "12"},
  {"name": "Lentil", "botanical": "Lens culinaris", "family": "Fabaceae", "chromosomes": "14"},
  {"name": "Soybean", "botanical": "Glycine max", "family": "Fabaceae", "chromosomes": "40"},
  {"name": "Winged Bean", "botanical": "Psophocarpus tetragonolobus", "family": "Fabaceae", "chromosomes": "18"},
  {"name": "Okra", "botanical": "Abelmoschus esculentus", "family": "Malvaceae", "chromosomes": "130"},
  {"name": "Potato", "botanical": "Solanum tuberosum", "family": "Solanaceae", "chromosomes": "48"},
  {"name": "Tomato", "botanical": "Solanum lycopersicum", "family": "Solanaceae", "chromosomes": "24"},
  {"name": "Eggplant", "botanical": "Solanum melongena", "family": "Solanaceae", "chromosomes": "24"},
  {"name": "Bell Pepper", "botanical": "Capsicum annuum", "family": "Solanaceae", "chromosomes": "24"},
  {"name": "Chili Pepper", "botanical": "Capsicum annuum", "family": "Solanaceae", "chromosomes": "24"},
  {"name": "Ground Cherry", "botanical": "Physalis peruviana", "family": "Solanaceae", "chromosomes": "48"},
  {"name": "Carrot", "botanical": "Daucus carota", "family": "Apiaceae", "chromosomes": "18"},
  {"name": "Celery", "botanical": "Apium graveolens", "family": "Apiaceae", "chromosomes": "22"},
  {"name": "Parsnip", "botanical": "Pastinaca sativa", "family": "Apiaceae", "chromosomes": "22"},
  {"name": "Parsley", "botanical": "Petroselinum crispum", "family": "Apiaceae", "chromosomes": "22"},
  {"name": "Coriander", "botanical": "Coriandrum sativum", "family": "Apiaceae", "chromosomes": "22"},
  {"name": "Fennel", "botanical": "Foeniculum vulgare", "family": "Apiaceae", "chromosomes": "22"},
  {"name": "Dill", "botanical": "Anethum graveolens", "family": "Apiaceae", "chromosomes": "22"},
  {"name": "Colocasia", "botanical": "Colocasia esculenta", "family": "Araceae", "chromosomes": "28"},
  {"name": "Elephant Foot Yam", "botanical": "Amorphophallus paeoniifolius", "family": "Araceae", "chromosomes": "26"}
];

// Vegetable emoji mapping
const vegetableEmojis = {
  'Onion': '🧅', 'Garlic': '🧄', 'Leek': '🥬', 'Welsh onion': '🧅', 'Shallot': '🧅', 'Chive': '🌿',
  'Asparagus': '🌾', 'Yam': '🍠', 'Sweet Corn': '🌽', 'Beet/Beetroot': '🫐', 'Swiss Chard': '🥬', 'Spinach': '🥬',
  'Sweet Potato': '🍠', 'Water Spinach': '🥬', 'Cabbage': '🥬', 'Cauliflower': '🥦', 'Broccoli': '🥦',
  'Brussels Sprouts': '🥬', 'Kale': '🥬', 'Kohlrabi': '🥬', 'Turnip': '🌀', 'Chinese Cabbage': '🥬',
  'Pak Choi': '🥬', 'Mustard Greens': '🥬', 'Radish': '🌀', 'Watercress': '🌿', 'Garden Cress': '🌿',
  'Horseradish': '🌿', 'Rutabaga': '🌀', 'Cucumber': '🥒', 'Pumpkin': '🎃', 'Summer Squash': '🥒',
  'Winter Squash': '🎃', 'Zucchini': '🥒', 'Watermelon': '🍉', 'Muskmelon': '🍈', 'Bitter Gourd': '🥒',
  'Bottle Gourd': '🥒', 'Snake Gourd': '🥒', 'Ridge Gourd': '🥒', 'Sponge Gourd': '🥒', 'Pointed Gourd': '🥒',
  'Chayote': '🥒', 'Lettuce': '🥬', 'Endive': '🥬', 'Chicory': '🥬', 'Globe Artichoke': '🌿',
  'Jerusalem Artichoke': '🌻', 'Dandelion': '🌻', 'Cassava': '🍠', 'Common Bean': '🫘', 'Lima Bean': '🫘',
  'Scarlet Runner Bean': '🫘', 'Garden Pea': '🟢', 'Chickpea': '🫘', 'Cowpea': '🫘', 'Black-eyed Pea': '🫘',
  'Mung Bean': '🫘', 'Black Gram': '🫘', 'Cluster Bean': '🫘', 'Fenugreek': '🌿', 'Fava Bean': '🫘',
  'Lentil': '🫘', 'Soybean': '🫘', 'Winged Bean': '🫘', 'Okra': '🌶️', 'Potato': '🥔', 'Tomato': '🍅',
  'Eggplant': '🍆', 'Bell Pepper': '🫑', 'Chili Pepper': '🌶️', 'Ground Cherry': '🍅', 'Carrot': '🥕',
  'Celery': '🥬', 'Parsnip': '🥕', 'Parsley': '🌿', 'Coriander': '🌿', 'Fennel': '🌿', 'Dill': '🌿',
  'Colocasia': '🍠', 'Elephant Foot Yam': '🍠'
};

// Application state
let filteredVegetables = [...vegetables];
let currentQuiz = null;
let quizQuestions = [];
let currentQuestionIndex = 0;
let quizScoreCount = 0;

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app...');
  init();
});

// Initialize the application
function init() {
  console.log('Initializing application...');
  setupEventListeners();
  populateFamilyFilters();
  renderVegetables();
  updateResultsCount();
  console.log('Application initialized successfully');
}

// Event listeners
function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Get DOM elements
  const searchInput = document.getElementById('searchInput');
  const familyFilter = document.getElementById('familyFilter');
  const sortSelect = document.getElementById('sortSelect');
  const randomBtn = document.getElementById('randomBtn');
  const tabBtns = document.querySelectorAll('.tab-btn');
  
  // Modal elements
  const randomModal = document.getElementById('randomModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const closeRandomBtn = document.getElementById('closeRandomBtn');
  const nextRandomBtn = document.getElementById('nextRandomBtn');
  
  // Quiz elements
  const startQuizBtn = document.getElementById('startQuizBtn');
  const nextQuestionBtn = document.getElementById('nextQuestionBtn');
  const finishQuizBtn = document.getElementById('finishQuizBtn');
  const retakeQuizBtn = document.getElementById('retakeQuizBtn');
  
  // Search and filter
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  
  if (familyFilter) {
    familyFilter.addEventListener('change', handleFilter);
  }
  
  if (sortSelect) {
    sortSelect.addEventListener('change', handleSort);
  }
  
  if (randomBtn) {
    randomBtn.addEventListener('click', showRandomVegetable);
  }

  // Tab navigation
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Modal controls
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }
  
  if (closeRandomBtn) {
    closeRandomBtn.addEventListener('click', closeModal);
  }
  
  if (nextRandomBtn) {
    nextRandomBtn.addEventListener('click', showRandomVegetable);
  }
  
  if (randomModal) {
    randomModal.addEventListener('click', (e) => {
      if (e.target === randomModal) closeModal();
    });
  }

  // Quiz controls
  if (startQuizBtn) {
    startQuizBtn.addEventListener('click', startQuiz);
  }
  
  if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener('click', nextQuestion);
  }
  
  if (finishQuizBtn) {
    finishQuizBtn.addEventListener('click', showQuizResults);
  }
  
  if (retakeQuizBtn) {
    retakeQuizBtn.addEventListener('click', resetQuiz);
  }
  
  console.log('Event listeners set up successfully');
}

// Populate family filter dropdowns
function populateFamilyFilters() {
  console.log('Populating family filters...');
  const families = [...new Set(vegetables.map(v => v.family))].sort();
  
  const familyFilter = document.getElementById('familyFilter');
  const quizFamily = document.getElementById('quizFamily');
  
  [familyFilter, quizFamily].forEach(select => {
    if (select) {
      families.forEach(family => {
        const option = document.createElement('option');
        option.value = family;
        option.textContent = family;
        select.appendChild(option);
      });
    }
  });
  
  console.log('Family filters populated with', families.length, 'families');
}

// Search functionality
function handleSearch() {
  console.log('Handling search...');
  const searchInput = document.getElementById('searchInput');
  const query = searchInput ? searchInput.value.toLowerCase() : '';
  
  filteredVegetables = vegetables.filter(veg => 
    veg.name.toLowerCase().includes(query) ||
    veg.botanical.toLowerCase().includes(query) ||
    veg.family.toLowerCase().includes(query)
  );
  
  applyFilters();
  console.log('Search completed, found', filteredVegetables.length, 'vegetables');
}

// Filter functionality
function handleFilter() {
  console.log('Handling filter...');
  const familyFilter = document.getElementById('familyFilter');
  const family = familyFilter ? familyFilter.value : '';
  
  if (family) {
    filteredVegetables = filteredVegetables.filter(veg => veg.family === family);
  }
  
  renderVegetables();
  updateResultsCount();
  console.log('Filter applied, showing', filteredVegetables.length, 'vegetables');
}

// Sort functionality
function handleSort() {
  console.log('Handling sort...');
  const sortSelect = document.getElementById('sortSelect');
  const sortBy = sortSelect ? sortSelect.value : 'name';
  
  filteredVegetables.sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'family':
        return a.family.localeCompare(b.family) || a.name.localeCompare(b.name);
      case 'chromosomes':
        return parseInt(a.chromosomes) - parseInt(b.chromosomes);
      default:
        return 0;
    }
  });
  
  renderVegetables();
  console.log('Sort applied by', sortBy);
}

// Apply all filters
function applyFilters() {
  const familyFilter = document.getElementById('familyFilter');
  const family = familyFilter ? familyFilter.value : '';
  
  if (family) {
    filteredVegetables = filteredVegetables.filter(veg => veg.family === family);
  }
  
  handleSort();
  updateResultsCount();
}

// Render vegetable cards
function renderVegetables() {
  console.log('Rendering vegetables...');
  const vegetableGrid = document.getElementById('vegetableGrid');
  
  if (!vegetableGrid) {
    console.error('Vegetable grid element not found');
    return;
  }
  
  vegetableGrid.innerHTML = '';
  
  filteredVegetables.forEach(vegetable => {
    const card = createVegetableCard(vegetable);
    vegetableGrid.appendChild(card);
  });
  
  console.log('Rendered', filteredVegetables.length, 'vegetable cards');
}

// Create vegetable card
function createVegetableCard(vegetable) {
  const card = document.createElement('div');
  card.className = `vegetable-card family-${vegetable.family.replace(/\s+/g, '-')}`;
  
  card.innerHTML = `
    <div class="vegetable-card__header">
      <div class="vegetable-icon">
        ${vegetableEmojis[vegetable.name] || '🥬'}
      </div>
      <h3 class="vegetable-name">${vegetable.name}</h3>
    </div>
    <div class="vegetable-details">
      <div class="detail-row">
        <span class="detail-label">Scientific:</span>
        <span class="detail-value botanical-name">${vegetable.botanical}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Family:</span>
        <span class="detail-value">
          <span class="family-badge">${vegetable.family}</span>
        </span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Chromosomes:</span>
        <span class="detail-value chromosome-value">2n = ${vegetable.chromosomes}</span>
      </div>
    </div>
  `;
  
  return card;
}

// Update results count
function updateResultsCount() {
  const resultsCount = document.getElementById('resultsCount');
  if (resultsCount) {
    const total = vegetables.length;
    const filtered = filteredVegetables.length;
    resultsCount.textContent = `Showing ${filtered} of ${total} vegetables`;
  }
}

// Tab switching
function switchTab(tabName) {
  console.log('Switching to tab:', tabName);
  
  // Update tab buttons
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  
  // Update tab content
  const tabContents = document.querySelectorAll('.tab-content');
  tabContents.forEach(content => {
    content.classList.toggle('active', content.id === `${tabName}-tab`);
  });
}

// Random vegetable modal
function showRandomVegetable() {
  console.log('Showing random vegetable...');
  const randomVeg = vegetables[Math.floor(Math.random() * vegetables.length)];
  displayRandomVegetable(randomVeg);
  
  const randomModal = document.getElementById('randomModal');
  if (randomModal) {
    randomModal.classList.remove('hidden');
  }
}

function displayRandomVegetable(vegetable) {
  const randomVegetableCard = document.getElementById('randomVegetableCard');
  
  if (randomVegetableCard) {
    randomVegetableCard.innerHTML = `
      <div class="vegetable-icon">
        ${vegetableEmojis[vegetable.name] || '🥬'}
      </div>
      <h3 class="vegetable-name">${vegetable.name}</h3>
      <div class="vegetable-details">
        <div class="detail-row">
          <span class="detail-label">Scientific Name:</span>
          <span class="detail-value botanical-name">${vegetable.botanical}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Family:</span>
          <span class="detail-value">
            <span class="family-badge">${vegetable.family}</span>
          </span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Chromosomes:</span>
          <span class="detail-value chromosome-value">2n = ${vegetable.chromosomes}</span>
        </div>
      </div>
    `;
  }
}

function closeModal() {
  const randomModal = document.getElementById('randomModal');
  if (randomModal) {
    randomModal.classList.add('hidden');
  }
}

// Quiz functionality
function startQuiz() {
  console.log('Starting quiz...');
  
  const quizType = document.getElementById('quizType');
  const quizFamily = document.getElementById('quizFamily');
  
  const type = quizType ? quizType.value : 'botanical';
  const family = quizFamily ? quizFamily.value : '';
  
  let quizData = family ? vegetables.filter(v => v.family === family) : vegetables;
  
  if (quizData.length < 4) {
    alert('Not enough vegetables in this family for a quiz. Please select "All Families" or choose a larger family.');
    return;
  }
  
  quizQuestions = generateQuizQuestions(quizData, type, 10);
  currentQuestionIndex = 0;
  quizScoreCount = 0;
  
  const quizContainer = document.getElementById('quizContainer');
  const quizResults = document.getElementById('quizResults');
  
  if (quizContainer) quizContainer.classList.remove('hidden');
  if (quizResults) quizResults.classList.add('hidden');
  
  showQuestion();
}

function generateQuizQuestions(data, type, count) {
  const questions = [];
  const usedVegetables = new Set();
  
  while (questions.length < count && usedVegetables.size < data.length) {
    const vegetable = data[Math.floor(Math.random() * data.length)];
    
    if (usedVegetables.has(vegetable.name)) continue;
    usedVegetables.add(vegetable.name);
    
    let question;
    switch (type) {
      case 'botanical':
        question = createBotanicalQuestion(vegetable, data);
        break;
      case 'family':
        question = createFamilyQuestion(vegetable, data);
        break;
      case 'chromosomes':
        question = createChromosomeQuestion(vegetable, data);
        break;
      case 'mixed':
        const types = ['botanical', 'family', 'chromosomes'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        question = generateQuizQuestions([vegetable], randomType, 1)[0];
        break;
    }
    
    if (question) questions.push(question);
  }
  
  return questions;
}

function createBotanicalQuestion(vegetable, data) {
  const wrongAnswers = data
    .filter(v => v.name !== vegetable.name)
    .map(v => v.botanical)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  
  const options = [vegetable.botanical, ...wrongAnswers].sort(() => Math.random() - 0.5);
  
  return {
    question: `What is the botanical name of ${vegetable.name}?`,
    options: options,
    correct: vegetable.botanical,
    explanation: `${vegetable.name} belongs to the family ${vegetable.family} and has the botanical name ${vegetable.botanical}.`
  };
}

function createFamilyQuestion(vegetable, data) {
  const wrongAnswers = [...new Set(data.map(v => v.family))]
    .filter(f => f !== vegetable.family)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  
  const options = [vegetable.family, ...wrongAnswers].sort(() => Math.random() - 0.5);
  
  return {
    question: `Which family does ${vegetable.name} (${vegetable.botanical}) belong to?`,
    options: options,
    correct: vegetable.family,
    explanation: `${vegetable.name} belongs to the ${vegetable.family} family.`
  };
}

function createChromosomeQuestion(vegetable, data) {
  const wrongAnswers = [...new Set(data.map(v => v.chromosomes))]
    .filter(c => c !== vegetable.chromosomes)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  
  const options = [vegetable.chromosomes, ...wrongAnswers]
    .map(c => `2n = ${c}`)
    .sort(() => Math.random() - 0.5);
  
  return {
    question: `What is the chromosome number of ${vegetable.name} (${vegetable.botanical})?`,
    options: options,
    correct: `2n = ${vegetable.chromosomes}`,
    explanation: `${vegetable.name} has a chromosome number of 2n = ${vegetable.chromosomes}.`
  };
}

function showQuestion() {
  if (currentQuestionIndex >= quizQuestions.length) {
    showQuizResults();
    return;
  }
  
  const question = quizQuestions[currentQuestionIndex];
  
  const questionText = document.getElementById('questionText');
  const currentQuestionEl = document.getElementById('currentQuestion');
  const quizTotal = document.getElementById('quizTotal');
  const answerOptions = document.getElementById('answerOptions');
  const questionFeedback = document.getElementById('questionFeedback');
  const nextQuestionBtn = document.getElementById('nextQuestionBtn');
  const finishQuizBtn = document.getElementById('finishQuizBtn');
  
  if (questionText) questionText.textContent = question.question;
  if (currentQuestionEl) currentQuestionEl.textContent = currentQuestionIndex + 1;
  if (quizTotal) quizTotal.textContent = quizQuestions.length;
  
  if (answerOptions) {
    answerOptions.innerHTML = '';
    question.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.className = 'answer-option';
      button.textContent = option;
      button.addEventListener('click', () => selectAnswer(option, button));
      answerOptions.appendChild(button);
    });
  }
  
  if (questionFeedback) questionFeedback.classList.add('hidden');
  if (nextQuestionBtn) nextQuestionBtn.classList.add('hidden');
  if (finishQuizBtn) finishQuizBtn.classList.add('hidden');
}

function selectAnswer(selected, button) {
  const question = quizQuestions[currentQuestionIndex];
  const isCorrect = selected === question.correct;
  
  if (isCorrect) {
    quizScoreCount++;
    button.classList.add('correct');
  } else {
    button.classList.add('incorrect');
    // Highlight correct answer
    const answerOptions = document.getElementById('answerOptions');
    if (answerOptions) {
      const correctButton = Array.from(answerOptions.children)
        .find(btn => btn.textContent === question.correct);
      if (correctButton) correctButton.classList.add('correct');
    }
  }
  
  // Disable all options
  const answerOptions = document.getElementById('answerOptions');
  if (answerOptions) {
    Array.from(answerOptions.children).forEach(btn => {
      btn.disabled = true;
      btn.style.cursor = 'not-allowed';
    });
  }
  
  // Show feedback
  const questionFeedback = document.getElementById('questionFeedback');
  if (questionFeedback) {
    questionFeedback.innerHTML = `
      <p><strong>${isCorrect ? 'Correct!' : 'Incorrect'}</strong></p>
      <p>${question.explanation}</p>
    `;
    questionFeedback.className = `question-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
  }
  
  // Update score display
  const quizScoreEl = document.getElementById('quizScore');
  if (quizScoreEl) quizScoreEl.textContent = quizScoreCount;
  
  // Show next button
  const nextQuestionBtn = document.getElementById('nextQuestionBtn');
  const finishQuizBtn = document.getElementById('finishQuizBtn');
  
  if (currentQuestionIndex < quizQuestions.length - 1) {
    if (nextQuestionBtn) nextQuestionBtn.classList.remove('hidden');
  } else {
    if (finishQuizBtn) finishQuizBtn.classList.remove('hidden');
  }
}

function nextQuestion() {
  currentQuestionIndex++;
  showQuestion();
}

function showQuizResults() {
  const quizContainer = document.getElementById('quizContainer');
  const quizResults = document.getElementById('quizResults');
  const finalScore = document.getElementById('finalScore');
  const scoreMessage = document.getElementById('scoreMessage');
  
  if (quizContainer) quizContainer.classList.add('hidden');
  if (quizResults) quizResults.classList.remove('hidden');
  
  const percentage = Math.round((quizScoreCount / quizQuestions.length) * 100);
  
  if (finalScore) {
    finalScore.textContent = `${quizScoreCount}/${quizQuestions.length} (${percentage}%)`;
  }
  
  let message;
  if (percentage >= 90) {
    message = "Excellent! You're a vegetable expert! 🌟";
  } else if (percentage >= 70) {
    message = "Great job! You have a good knowledge of vegetables! 👏";
  } else if (percentage >= 50) {
    message = "Good work! Keep studying to improve your score! 📚";
  } else {
    message = "Keep practicing! Use the learning tips to improve! 💪";
  }
  
  if (scoreMessage) scoreMessage.textContent = message;
}

function resetQuiz() {
  const quizContainer = document.getElementById('quizContainer');
  const quizResults = document.getElementById('quizResults');
  
  if (quizContainer) quizContainer.classList.add('hidden');
  if (quizResults) quizResults.classList.add('hidden');
  
  currentQuestionIndex = 0;
  quizScoreCount = 0;
}