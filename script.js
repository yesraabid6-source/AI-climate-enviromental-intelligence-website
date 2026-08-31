// Interactive Layer Data Configuration
const layerData = {
  flood: {
    label: 'FLOOD RISK — live predictive hydro model',
    score: 72,
    tag: 'High — soil saturated, monitor runoff',
    color: '#5C7FB5',
    image: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=1200&q=80',
    regionImg: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=150&q=80',
    dotClass: 'bg-blue-400'
  },
  fire: {
    label: 'WILDFIRE RISK — fuel moisture & thermal vectors',
    score: 58,
    tag: 'Moderate — canopy dryness rising',
    color: '#B5654A',
    image: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1200&q=80',
    regionImg: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=150&q=80',
    dotClass: 'bg-amber-500'
  },
  air: {
    label: 'AIR QUALITY — inversion layer & particulate drift',
    score: 41,
    tag: 'Moderate — sensitive groups caution',
    color: '#A8B268',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
    regionImg: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=150&q=80',
    dotClass: 'bg-emerald-400'
  },
  climate: {
    label: 'CLIMATE TREND — 30yr baseline temperature shift',
    score: 65,
    tag: 'Elevated — +1.84°C above historical mean',
    color: '#7C8A6A',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80',
    regionImg: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=150&q=80',
    dotClass: 'bg-clay'
  },
};

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Hamburger Toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Layer Elements
  const chips = document.querySelectorAll('.layer-chip');
  const legend = document.getElementById('mapLegend');
  const scoreEl = document.getElementById('riskScore');
  const labelEl = document.getElementById('riskLabel');
  const zones = document.querySelectorAll('#riskZones ellipse');
  const mapBgImg = document.getElementById('mapSatelliteBg');
  const regionThumb = document.getElementById('regionThumbnail');

  function applyLayer(key) {
    const d = layerData[key];
    if (!d) return;

    if (legend) {
      legend.innerHTML = `<span class="w-2 h-2 rounded-full ${d.dotClass}"></span><span>${d.label}</span>`;
    }
    if (scoreEl) {
      scoreEl.textContent = d.score;
    }
    if (labelEl) {
      labelEl.innerHTML = `<span class="w-2 h-2 rounded-full" style="background-color: ${d.color}"></span> ${d.tag}`;
    }

    // Map background image swap with fade
    if (mapBgImg) {
      mapBgImg.style.opacity = '0.2';
      setTimeout(() => {
        mapBgImg.src = d.image;
        mapBgImg.style.opacity = '0.6';
      }, 250);
    }

    // Thumbnail swap
    if (regionThumb) {
      regionThumb.src = d.regionImg;
    }

    // SVG Heatmap color update
    zones.forEach((z, i) => {
      z.setAttribute('fill', d.color);
      z.setAttribute('opacity', (0.6 - i * 0.08).toString());
    });
  }

  // Layer Click Event Listeners
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      applyLayer(chip.dataset.layer);
    });
  });

  // Default active layer
  applyLayer('flood');

  // Timeline Slider Listener
  const slider = document.getElementById('yearSlider');
  const yearOut = document.getElementById('mapYear');
  const sliderBadge = document.getElementById('sliderYearBadge');

  if (slider) {
    slider.addEventListener('input', () => {
      const year = Number(slider.value);
      if (yearOut) yearOut.textContent = year;
      if (sliderBadge) sliderBadge.textContent = year;

      const activeChip = document.querySelector('.layer-chip.active');
      const activeLayerKey = activeChip ? activeChip.dataset.layer : 'flood';
      const baseScore = layerData[activeLayerKey].score;
      
      const drift = Math.round((year - 2026) * 0.95);
      const computedScore = Math.max(5, Math.min(99, baseScore + drift));
      
      if (scoreEl) scoreEl.textContent = computedScore;
    });
  }
});

// Modal Functions
window.openDemoModal = function() {
  const modal = document.getElementById('demoModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
};

window.closeDemoModal = function() {
  const modal = document.getElementById('demoModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
};

window.handleDemoSubmit = function(e) {
  e.preventDefault();
  const success = document.getElementById('modalSuccess');
  if (success) {
    success.classList.remove('hidden');
    setTimeout(() => {
      window.closeDemoModal();
      success.classList.add('hidden');
      e.target.reset();
    }, 2200);
  }
};