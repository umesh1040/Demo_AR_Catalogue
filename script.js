const modelViewer = document.getElementById('modelViewer');
const slider = document.querySelector('.slider');
const progressContainer = document.querySelector('.progress-container');

// --------------------
// PRODUCTS DATA
// --------------------
const products = [
  { 
    name: "Split Body Ball Valve", 
    emoji: "🧱", 
    desc: "Precision valve body machined on 3-axis VMC for industrial fluid control.", 
    price: "—", 
    model: "Model/split_body_ball_valve.glb" 
  },
  { 
    name: "Axial Bearing Assembly", 
    emoji: "⚙️", 
    desc: "High-accuracy CNC-turned bearing assembly for smooth rotational performance.", 
    price: "—", 
    model: "Model/axeal_bearing_assembly.glb" 
  },
  { 
    name: "AeroVortex Turbine Wheel", 
    emoji: "🌀", 
    desc: "Lightweight turbine wheel prototype cut using 5-axis VMC for aerodynamic testing.", 
    price: "—", 
    model: "Model/aerovortex_turbine_wheel.glb" 
  },
  { 
    name: "Bolt and Nut", 
    emoji: "🔩", 
    desc: "Precision fastener set turned and threaded on CNC lathe for industrial applications.", 
    price: "—", 
    model: "Model/bolt_and_nut.glb" 
  },
  { 
    name: "Gear Assembly", 
    emoji: "⚙️", 
    desc: "Spur and helical gears milled on VMC for transmission and motion systems.", 
    price: "—", 
    model: "Model/gears.glb" 
  },
  { 
    name: "Hypoid Gear", 
    emoji: "🛞", 
    desc: "Complex hypoid gear machined with precision CNC profiling for automotive differentials.", 
    price: "—", 
    model: "Model/hypoid_gear.glb" 
  },
  { 
    name: "Spindle Bracket Holder", 
    emoji: "🔧", 
    desc: "VMC-milled bracket holder used for spindle or fixture support in machine tools.", 
    price: "—", 
    model: "Model/spindle_bracket_holder.glb" 
  },
  { 
    name: "Remontage CNC Fontaine", 
    emoji: "💧", 
    desc: "Multi-part CNC assembly component with high surface finish and tight tolerance.", 
    price: "—", 
    model: "Model/remontage_cnc_fontaine.glb" 
  }
];



// --------------------
// DYNAMICALLY CREATE SLIDER ITEMS
// --------------------
slider.innerHTML = "";
products.forEach((product, index) => {
  const slide = document.createElement("div");
  slide.className = "slide";
  if(index === 0) slide.classList.add("selected"); // first product selected
  slide.setAttribute("data-model", product.model);
  slide.textContent = `${product.emoji} ${product.name}`;
  slider.appendChild(slide);
});

// --------------------
// DYNAMICALLY CREATE PRODUCT CARDS
// --------------------
const productList = document.querySelector(".product-list");
productList.innerHTML = "";

products.forEach((product, index) => {
  const card = document.createElement("div");
  card.className = "product-card product-btn";
  if(index === 0) card.classList.add("selected"); // first product selected
  card.setAttribute("data-model", product.model);
  card.innerHTML = `
    <div class="product-info">
    
      <div class="product-header">
        <h3 class="product-name">${product.name}</h3>
     
      </div>
      <p class="product-desc">${product.desc}</p>
      <p class="product-price">${product.price}</p>
    </div>
  `;
  productList.appendChild(card);
});

// --------------------
// INITIALIZE VARIABLES AFTER GENERATION
// --------------------
const slides = document.querySelectorAll('.slide');
const productButtons = document.querySelectorAll('.product-btn');

// --------------------
// FUNCTION TO SWITCH MODEL
// --------------------
function switchModel(model) {
  modelViewer.src = model;

  slides.forEach(slide => slide.classList.remove('selected'));
  productButtons.forEach(btn => btn.classList.remove('selected'));

  slides.forEach(slide => {
    if(slide.getAttribute('data-model') === model) slide.classList.add('selected');
  });
  productButtons.forEach(btn => {
    if(btn.getAttribute('data-model') === model) btn.classList.add('selected');
  });
}

// --------------------
// SLIDER CLICK
// --------------------
slides.forEach(slide => {
  slide.addEventListener('click', () => switchModel(slide.getAttribute('data-model')));
});

// --------------------
// PRODUCT BUTTON CLICK
// --------------------
productButtons.forEach(button => {
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    switchModel(button.getAttribute('data-model'));
  });
});

// --------------------
// LOAD FIRST PRODUCT MODEL
// --------------------
if(products.length > 0) modelViewer.src = products[0].model;

// --------------------
// PROGRESS BAR
// --------------------
const progressBar = document.getElementById('progressBar');
function updateProgressBar() {
  const isScrollable = slider.scrollWidth > slider.clientWidth;
  progressContainer.style.display = isScrollable ? 'block' : 'none';
  if(isScrollable) {
    const scrollPercentage = (slider.scrollLeft / (slider.scrollWidth - slider.clientWidth)) * 100;
    progressBar.style.width = Math.min(Math.max(scrollPercentage, 0), 100) + '%';
  }
}
slider.addEventListener('scroll', () => setTimeout(updateProgressBar, 10));
slider.addEventListener('touchstart', () => slider.style.scrollBehavior = 'auto', { passive:true });
slider.addEventListener('touchend', () => { slider.style.scrollBehavior = 'smooth'; updateProgressBar(); }, { passive:true });
updateProgressBar();
window.addEventListener('resize', () => setTimeout(updateProgressBar, 100));

// --------------------
// MODEL VIEWER EVENTS
// --------------------
modelViewer.addEventListener('error', (event) => console.error('Model loading error:', event));
modelViewer.addEventListener('load', () => console.log('Model loaded successfully'));

 
