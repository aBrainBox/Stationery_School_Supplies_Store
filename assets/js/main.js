/* ==========================================================================
   Stationery Store - Main Interactive Logic (Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- Mobile Drawer Menu ---
  const mobileToggle = document.querySelectorAll('.mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');

  function openDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('active');
    if (drawerOverlay) drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove('active');
    if (drawerOverlay) drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  mobileToggle.forEach(btn => btn.addEventListener('click', openDrawer));
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  // --- Highlight Active Link in Mobile Drawer ---
  if (mobileDrawer) {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const drawerLinks = mobileDrawer.querySelectorAll('.nav-link-custom:not(.drawer-dropdown-toggle)');
    drawerLinks.forEach(link => {
      if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // --- Mobile Drawer Dropdown Toggles ---
  const drawerToggles = document.querySelectorAll('.drawer-dropdown-toggle');
  drawerToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const submenu = toggle.nextElementSibling;
      const chevron = toggle.querySelector('.fa-chevron-down');
      
      if (submenu) {
        const isCollapsed = window.getComputedStyle(submenu).display === 'none';
        if (isCollapsed) {
          submenu.style.display = 'block';
          if (chevron) chevron.style.transform = 'rotate(180deg)';
        } else {
          submenu.style.display = 'none';
          if (chevron) chevron.style.transform = '';
        }
      }
    });
  });

  // --- Accordion Dropdown Handler (Clicking Question / Chevron toggles Answer) ---
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.accordion-button[data-bs-toggle="collapse"]');
    if (!btn) return;
    
    e.preventDefault();
    const targetId = btn.getAttribute('data-bs-target');
    const targetCollapse = targetId ? document.querySelector(targetId) : null;

    if (targetCollapse) {
      const isCurrentlyOpen = targetCollapse.classList.contains('show') || targetCollapse.style.display === 'block';

      if (isCurrentlyOpen) {
        targetCollapse.classList.remove('show');
        targetCollapse.style.display = 'none';
        btn.classList.add('collapsed');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        targetCollapse.classList.add('show');
        targetCollapse.style.display = 'block';
        btn.classList.remove('collapsed');
        btn.setAttribute('aria-expanded', 'true');
      }
    }
  });

  // --- Cart & Wishlist State ---
  let cartCount = parseInt(localStorage.getItem('cart_count') || '3');
  let wishlistCount = parseInt(localStorage.getItem('wishlist_count') || '5');

  function updateBadgeUI() {
    const cartBadges = document.querySelectorAll('.cart-badge-count');
    const wishlistBadges = document.querySelectorAll('.wishlist-badge-count');

    cartBadges.forEach(badge => badge.textContent = cartCount);
    wishlistBadges.forEach(badge => badge.textContent = wishlistCount);
  }

  updateBadgeUI();

  // --- Toast Notification System ---
  function showToast(message, iconClass = 'fa-check-circle') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.innerHTML = `<i class="fas ${iconClass}" style="color: var(--secondary); font-size: 1.2rem;"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // --- Add to Cart Buttons ---
  document.body.addEventListener('click', (e) => {
    const addCartBtn = e.target.closest('.add-to-cart-btn');
    if (addCartBtn) {
      e.preventDefault();
      const itemTitle = addCartBtn.getAttribute('data-title') || 'Item';
      cartCount++;
      localStorage.setItem('cart_count', cartCount);
      updateBadgeUI();
      showToast(`<strong>${itemTitle}</strong> added to shopping cart!`);
    }

    const addWishlistBtn = e.target.closest('.add-to-wishlist-btn');
    if (addWishlistBtn) {
      e.preventDefault();
      const itemTitle = addWishlistBtn.getAttribute('data-title') || 'Item';
      if (addWishlistBtn.classList.contains('active')) {
        addWishlistBtn.classList.remove('active');
        wishlistCount = Math.max(0, wishlistCount - 1);
        showToast(`Removed from wishlist.`, 'fa-heart');
      } else {
        addWishlistBtn.classList.add('active');
        wishlistCount++;
        showToast(`<strong>${itemTitle}</strong> added to wishlist!`, 'fa-heart');
      }
      localStorage.setItem('wishlist_count', wishlistCount);
      updateBadgeUI();
    }
  });

  // --- Quantity Selector (+/-) ---
  const qtyWrappers = document.querySelectorAll('.qty-selector');
  qtyWrappers.forEach(wrapper => {
    const minusBtn = wrapper.querySelector('.qty-minus');
    const plusBtn = wrapper.querySelector('.qty-plus');
    const input = wrapper.querySelector('.qty-input');

    if (minusBtn && plusBtn && input) {
      minusBtn.addEventListener('click', () => {
        let val = parseInt(input.value) || 1;
        if (val > 1) input.value = val - 1;
        input.dispatchEvent(new Event('change'));
      });
      plusBtn.addEventListener('click', () => {
        let val = parseInt(input.value) || 1;
        input.value = val + 1;
        input.dispatchEvent(new Event('change'));
      });
    }
  });

  // --- Active Nav Highlight ---
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link-custom, .mobile-drawer a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });

  // --- Quick View Modal Functionality ---
  document.body.addEventListener('click', (e) => {
    const quickViewBtn = e.target.closest('.quick-view-btn');
    if (quickViewBtn) {
      e.preventDefault();
      const title = quickViewBtn.getAttribute('data-title') || 'Premium Gel Pens Set';
      const price = quickViewBtn.getAttribute('data-price') || '$14.99';
      const img = quickViewBtn.getAttribute('data-img') || 'https://images.unsplash.com/photo-1585336261026-8f5786372966?q=80&w=600&auto=format&fit=crop';
      
      const modal = document.getElementById('quickViewModal');
      if (modal) {
        const modalTitle = modal.querySelector('.modal-product-title');
        const modalPrice = modal.querySelector('.modal-product-price');
        const modalImg = modal.querySelector('.modal-product-img');

        if (modalTitle) modalTitle.textContent = title;
        if (modalPrice) modalPrice.textContent = price;
        if (modalImg) modalImg.src = img;

        modal.style.display = 'flex';
      }
    }
  });

  const modalCloseBtns = document.querySelectorAll('.modal-close');
  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.custom-modal');
      if (modal) modal.style.display = 'none';
    });
  });

  // Close modal when clicking background overlay
  const customModals = document.querySelectorAll('.custom-modal');
  customModals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  });

  // --- Bundle Savings Calculator UI ---
  const bundleCheckboxes = document.querySelectorAll('.bundle-item-check');
  const bundleTotalPriceEl = document.getElementById('bundleTotalPrice');
  const bundleSavingsEl = document.getElementById('bundleSavingsPrice');

  if (bundleCheckboxes.length > 0 && bundleTotalPriceEl) {
    function calculateBundleTotal() {
      let total = 0;
      let originalTotal = 0;
      bundleCheckboxes.forEach(chk => {
        if (chk.checked) {
          total += parseFloat(chk.getAttribute('data-price') || '0');
          originalTotal += parseFloat(chk.getAttribute('data-original-price') || chk.getAttribute('data-price') || '0');
        }
      });
      bundleTotalPriceEl.textContent = `$${total.toFixed(2)}`;
      if (bundleSavingsEl) {
        const savings = Math.max(0, originalTotal - total);
        bundleSavingsEl.textContent = `$${savings.toFixed(2)}`;
      }
    }

    bundleCheckboxes.forEach(chk => chk.addEventListener('change', calculateBundleTotal));
    calculateBundleTotal();
  }

  // --- Password Show / Hide Toggle ---
  document.body.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('.password-toggle-btn');
    if (toggleBtn) {
      e.preventDefault();
      const wrapper = toggleBtn.closest('.password-input-wrapper');
      if (wrapper) {
        const input = wrapper.querySelector('input');
        const icon = toggleBtn.querySelector('i');
        if (input) {
          if (input.type === 'password') {
            input.type = 'text';
            if (icon) {
              icon.classList.remove('fa-eye');
              icon.classList.add('fa-eye-slash');
            }
          } else {
            input.type = 'password';
            if (icon) {
              icon.classList.remove('fa-eye-slash');
              icon.classList.add('fa-eye');
            }
          }
        }
      }
    }
  });

  // --- Back to Top Button ---
  const backToTopBtn = document.createElement('button');
  backToTopBtn.id = 'backToTop';
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.setAttribute('aria-label', 'Back to Top');
  backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
